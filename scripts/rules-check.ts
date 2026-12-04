// ─── Prova delle regole di Firestore sull'emulatore ──────────────────────────
// `npm run rules` (avvia da sé gli emulatori di Auth e Firestore, progetto
// demo: niente rete né progetto vero). Tre utenti anonimi giocano le
// operazioni delle stanze con gli stessi campi di online/firebaseTransport.ts:
// quelle lecite devono passare, quelle vietate devono essere rifiutate.

import { initializeApp, type FirebaseApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, signInAnonymously } from 'firebase/auth';
import {
  connectFirestoreEmulator, deleteDoc, doc, FieldPath, getDoc, getFirestore,
  serverTimestamp, setDoc, updateDoc, type Firestore,
} from 'firebase/firestore';

const PROJECT = process.env.GCLOUD_PROJECT ?? 'demo-dominio';
const [host = '127.0.0.1', port = '8080'] = (process.env.FIRESTORE_EMULATOR_HOST ?? '127.0.0.1:8080').split(':');
const authHost = process.env.FIREBASE_AUTH_EMULATOR_HOST ?? '127.0.0.1:9099';

interface Client { readonly uid: string; readonly db: Firestore }

async function client(name: string): Promise<Client> {
  const app: FirebaseApp = initializeApp({ apiKey: 'demo', authDomain: 'demo', projectId: PROJECT, appId: 'demo' }, name);
  const auth = getAuth(app);
  connectAuthEmulator(auth, `http://${authHost}`, { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, host, Number(port));
  const cred = await signInAnonymously(auth);
  return { uid: cred.user.uid, db };
}

let failures = 0;
async function expectOk(label: string, op: () => Promise<unknown>) {
  try { await op(); console.log(`  ✓ ${label}`); }
  catch (e) { failures++; console.log(`  ✗ ${label} — rifiutata: ${(e as Error).message}`); }
}
async function expectDenied(label: string, op: () => Promise<unknown>) {
  try { await op(); failures++; console.log(`  ✗ ${label} — accettata, doveva essere rifiutata`); }
  catch { console.log(`  ✓ ${label} (rifiutata)`); }
}

const host_ = await client('host');
const friend = await client('friend');
const stranger = await client('stranger');
const code = `T${Date.now().toString(36).toUpperCase()}`;
const ref = (c: Client) => doc(c.db, 'rooms', code);

console.log(`Stanza ${code}`);
await expectOk('chi crea la stanza la crea', () => setDoc(ref(host_), {
  code, hostUid: host_.uid, status: 'lobby', movementRule: 'adjacent',
  seats: [
    { kind: 'host', name: 'A', factionId: 'BIANCHI', uid: host_.uid },
    { kind: 'friend', name: 'Amico', factionId: 'MANO_NERA', uid: null },
    { kind: 'cpu', name: 'CPU', factionId: 'STRADA', uid: null },
  ],
  members: [host_.uid], version: 0, state: null, writer: null, seen: {}, cpuDriver: null,
  updatedAt: serverTimestamp(),
}));
await expectOk('battito di chi ha creato la stanza', () => updateDoc(ref(host_), new FieldPath('seen', host_.uid), serverTimestamp()));

const room = (await getDoc(ref(friend))).data()!;
await expectOk('l\'amico entra', () => updateDoc(ref(friend), {
  seats: room.seats.map((s: { kind: string; uid: string | null }) => (s.kind === 'friend' ? { ...s, uid: friend.uid, name: 'Bea' } : s)),
  members: [host_.uid, friend.uid], updatedAt: serverTimestamp(),
}));
await expectOk('battito dell\'amico', () => updateDoc(ref(friend), new FieldPath('seen', friend.uid), serverTimestamp()));
await expectDenied('battito a nome di un altro', () => updateDoc(ref(friend), new FieldPath('seen', host_.uid), serverTimestamp()));
await expectDenied('battito di chi non è nella stanza', () => updateDoc(ref(stranger), new FieldPath('seen', stranger.uid), serverTimestamp()));
await expectDenied('prendere le CPU prima che la partita parta', () => updateDoc(ref(friend), { cpuDriver: friend.uid, updatedAt: serverTimestamp() }));

await expectOk('chi crea la stanza scrive il primo stato', () => updateDoc(ref(host_), {
  state: '{}', version: 1, writer: host_.uid, status: 'playing', updatedAt: serverTimestamp(),
}));
await expectDenied('l\'amico dà le CPU a un altro', () => updateDoc(ref(friend), { cpuDriver: host_.uid, updatedAt: serverTimestamp() }));
await expectDenied('un estraneo prende le CPU', () => updateDoc(ref(stranger), { cpuDriver: stranger.uid, updatedAt: serverTimestamp() }));
await expectDenied('prendere le CPU cambiando anche lo stato', () => updateDoc(ref(friend), { cpuDriver: friend.uid, version: 9, updatedAt: serverTimestamp() }));
await expectOk('l\'amico prende le CPU', () => updateDoc(ref(friend), { cpuDriver: friend.uid, updatedAt: serverTimestamp() }));
await expectOk('l\'amico scrive lo stato (turno CPU)', () => updateDoc(ref(friend), {
  state: '{"x":1}', version: 2, writer: friend.uid, status: 'playing', updatedAt: serverTimestamp(),
}));
await expectDenied('scrittura con versione vecchia', () => updateDoc(ref(host_), {
  state: '{"old":1}', version: 2, writer: host_.uid, status: 'playing', updatedAt: serverTimestamp(),
}));
await expectDenied('l\'amico chiude la stanza', () => deleteDoc(ref(friend)));
await expectOk('chi l\'ha creata chiude la stanza', () => deleteDoc(ref(host_)));

console.log(failures ? `\n${failures} regole sbagliate` : '\nRegole corrette');
process.exit(failures ? 1 : 0);
