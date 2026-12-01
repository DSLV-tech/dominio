# ─────────────────────────────────────────────────────────────────────────────
# DOMINIO — pezzi di gioco v3: truppe in posa da scontro, bandiere al vento, dadi,
# arena dello scontro.
# Blender 4.5+ / 5.x (anche headless:  blender -b -P build_pezzi.py
#                                      oppure  python3 build_pezzi.py  con il modulo bpy)
#
# Riusa gli helper di build_dominio.py (MB, mat, hexc, FACTIONS) e produce:
#   ../public/models/truppe.glb   4× "Truppa_<F>" + 4× "Bandiera_<F>"  (stessi nomi/scala di prima)
#   ../public/models/dadi.glb     "Dado_Attacco", "Dado_Difesa"  (lato 1, centrati)
#   ../public/models/arena.glb    "Arena" (piazza dello scontro, origine al centro del piano)
#   (gli stemmi delle fazioni, UI e arena, sono illustrazioni Gemini in public/ui/stemma_<f>.png)
#   renders/truppe_v2.png         vetrina delle pedine (v3: pose da scontro, ombreggiatura morbida)
#
# Facce dei dadi (coordinate Blender → three.js):
#   1:+Z→+Y   6:-Z→-Y   2:-Y→+Z   5:+Y→-Z   3:+X→+X   4:-X→-X
# ─────────────────────────────────────────────────────────────────────────────
import bpy, bmesh, math, os, sys
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else \
    "/Users/cristiandisalvo/Documents/GitHub/riskio/riskio/dominio-game/blender"
GAME = os.path.dirname(HERE)
_ns = {'__file__': os.path.join(HERE, 'build_dominio.py')}
exec(open(os.path.join(HERE, 'build_dominio.py')).read(), _ns)
MB, mat, hexc, FACTIONS, MATS = _ns['MB'], _ns['mat'], _ns['hexc'], _ns['FACTIONS'], _ns['MATS']
PI = math.pi

FACTION_ORDER = ('BIANCHI', 'MANO_NERA', 'STRADA', 'ORDINE')


# ── Mesh builder esteso: spigoli smussati, teli, prismi ─────────────────────
class MB2(MB):
    def _idx(self, m):
        if m not in self.mats: self.mats.append(m)
        return self.mats.index(m)

    def bbox(self, x, y, z, sx, sy, sz, m, r=0.02, seg=2, rz=0.0, rx=0.0, ry=0.0):
        """Box con spigoli smussati (origine alla base, come MB.box)."""
        M = Matrix.Translation((x, y, z + sz / 2)) @ self._R(rx, ry, rz) @ Matrix.Diagonal((sx, sy, sz, 1))
        vs = bmesh.ops.create_cube(self.bm, size=1.0, matrix=M)['verts']
        faces = {f for v in vs for f in v.link_faces}
        edges = list({e for v in vs for e in v.link_edges})
        r = min(r, sx * .45, sy * .45, sz * .45)
        res = bmesh.ops.bevel(self.bm, geom=edges, offset=r, offset_type='OFFSET', segments=seg,
                              profile=0.5, affect='EDGES', clamp_overlap=True)
        mi = self._idx(m)
        for f in list(faces) + list(res['faces']):
            if f.is_valid: f.material_index = mi

    def prism(self, pts, z0, z1, m, M=Matrix.Identity(4)):
        """Estrude un poligono 2D (x, y) da z0 a z1."""
        lo = [self.bm.verts.new(M @ Vector((x, y, z0))) for x, y in pts]
        hi = [self.bm.verts.new(M @ Vector((x, y, z1))) for x, y in pts]
        n = len(pts); fs = [self.bm.faces.new(hi), self.bm.faces.new(list(reversed(lo)))]
        for i in range(n):
            j = (i + 1) % n
            fs.append(self.bm.faces.new((lo[i], lo[j], hi[j], hi[i])))
        mi = self._idx(m)
        for f in fs: f.material_index = mi

    def cloth(self, x0, z0, w, h, m, nx=10, nz=5, amp=.035, waves=1.6, thick=.008):
        """Telo della bandiera, ondulato lungo X, attaccato all'asta in x0."""
        mi = self._idx(m)
        def y_at(u): return amp * math.sin(u * waves * PI) * u
        for side in (-1, 1):
            grid = [[self.bm.verts.new((x0 + w * i / nx, y_at(i / nx) + side * thick / 2,
                                        z0 + h * k / nz - .015 * math.sin(i / nx * PI) * (i / nx)))
                     for k in range(nz + 1)] for i in range(nx + 1)]
            for i in range(nx):
                for k in range(nz):
                    q = (grid[i][k], grid[i + 1][k], grid[i + 1][k + 1], grid[i][k + 1])
                    f = self.bm.faces.new(q if side > 0 else tuple(reversed(q)))
                    f.material_index = mi

    def limb(self, a, b, r1, r2, m, seg=10):
        """Tronco di cono da a a b (braccia, gambe, armi in posa)."""
        d = b - a
        M = Matrix.Translation(a) @ Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4() \
            @ Matrix.Translation((0, 0, d.length / 2))
        r = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=seg,
                                  radius1=r1, radius2=r2, depth=d.length, matrix=M)
        self._tag(r['verts'], m)

    def ball(self, p, r, m, sub=2, s=(1, 1, 1)):
        self.sph(p.x, p.y, p.z, r, m, sub=sub, sx=s[0], sy=s[1], sz=s[2])

    def mesh(self, name):
        me = super().mesh(name)
        return me


def smooth(me, angle=50):
    """Ombreggiatura morbida, spigoli vivi oltre `angle` gradi (finiture in vertex color)."""
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    me.set_sharp_from_angle(angle=math.radians(angle))
    me.update()
    return me


# ── Materiali condivisi ─────────────────────────────────────────────────────
def materials():
    M = {
        'skin': mat('Pelle', '#d9a07a', .6), 'skin2': mat('Pelle_Scura', '#9a6644', .6),
        'black': mat('Nero', '#121214', .5), 'white': mat('Bianco', '#eeeae2', .6),
        'red': mat('Rosso', '#b3261e', .5), 'gold': mat('Oro', '#d4a640', .3, .8),
        'metal': mat('Metallo', '#9aa3ab', .3, .7), 'wood': mat('Legno', '#7a4a26', .7),
        'leather': mat('Cuoio', '#5a3420', .6), 'eye': mat('Occhi', '#0c0c0e', .2),
        'stone': mat('Pietra', '#6d6a64', .85), 'stone2': mat('Pietra_Chiara', '#8d877c', .85),
        'cobble': mat('Porfido', '#3e3a37', .9), 'lamp': mat('Lampione_Luce', '#ffd27a', .4, emit='#ffcf73', estr=6, night=False),
        'iron': mat('Ghisa', '#1d2125', .5, .5), 'felt': mat('Panno', '#5b1a1c', .95),
        'pip_dark': mat('Punto_Scuro', '#16233f', .4), 'pip_light': mat('Punto_Chiaro', '#f4efe6', .4),
        'die_atk': mat('Dado_Rosso', '#b0221c', .25), 'die_def': mat('Dado_Avorio', '#ece4d2', .3),
        'mouth': mat('Bocca', '#5a2420', .6),
    }
    FM = {f: mat('Fazione_' + f, FACTIONS[f][1], .5) for f in FACTIONS}
    FD = {f: mat('FazioneScuro_' + f, tuple(c * .2 for c in hexc(FACTIONS[f][1])[:3]) + (1,), .6) for f in FACTIONS}
    return M, FM, FD


# ── Truppe v3: figurine in posa da scontro ─────────────────────────────────
# Fronte del personaggio verso -Y (→ +Z in three.js). Testa grande e mani a
# pugno per leggersi anche piccole sulla plancia; arti costruiti tra giunture
# (spalla → gomito → polso) così ogni fazione ha la sua posa e la sua arma.
G = .067                                    # piano della basetta
TORSO_Z0, TORSO_Z1, TORSO_R0, TORSO_R1, TORSO_SY = .46, .77, .125, .172, .64
HEAD = Vector((0, 0, .955))


def V(x, y, z): return Vector((x, y, z))


def torso_front(x, z):
    """y della superficie frontale del busto (cilindro ellittico rastremato)."""
    t = min(1, max(0, (z - TORSO_Z0) / (TORSO_Z1 - TORSO_Z0)))
    r = TORSO_R0 + (TORSO_R1 - TORSO_R0) * t
    return -TORSO_SY * math.sqrt(max(r * r - x * x, 0))


TORSO_TILT = math.atan((TORSO_R1 - TORSO_R0) / (TORSO_Z1 - TORSO_Z0) * TORSO_SY)


def figure(fid, M, FM, FD):
    m = MB2(); fc = FM[fid]; fd = FD[fid]; sk = M['skin']
    # basetta: ottagono scuro, anello d'oro, piano nel colore di fazione, targhetta
    m.cyl(0, 0, 0, .31, .3, .045, fd, seg=16)
    m.cyl(0, 0, .045, .3, .3, .012, M['gold'], seg=16)
    m.cyl(0, 0, .057, .275, .275, .01, fc, seg=16)
    m.bbox(0, -.3, .012, .12, .02, .03, M['gold'], r=.006)

    def plate(pts, x, z, mm, depth=.012, rz=0.0):
        """Pannello sottile appoggiato sul fronte del busto (cravatte, baveri, tasche)."""
        R = Matrix.Translation(V(x, torso_front(x, z) + .004, z)) @ Matrix.Rotation(rz, 4, 'Y') \
            @ Matrix.Rotation(PI / 2 + TORSO_TILT, 4, 'X')
        m.prism(pts, 0, depth, mm, R)

    def arm(sx, elbow, wrist, sleeve, hand, r=.05, cuff=None):
        sh = V(sx * .185, 0, .755)
        m.ball(sh, r * 1.3, sleeve, sub=2, s=(1, 1, .9))
        m.limb(sh, elbow, r, r * .9, sleeve)
        m.ball(elbow, r * .9, sleeve, sub=1)
        m.limb(elbow, wrist, r * .9, r * .8, sleeve)
        d = (wrist - elbow).normalized()
        if cuff: m.limb(wrist - d * .025, wrist + d * .005, r * .88, r * .88, cuff)
        fist = wrist + d * .035
        m.ball(fist, .047, hand, sub=2, s=(.9, 1, 1.05))
        return fist

    def legs(pants, shoes, sole=None):
        for sx in (-1, 1):
            hip, knee, ank = V(sx * .075, 0, .43), V(sx * .086, -.012, .25), V(sx * .094, 0, .1)
            m.limb(hip, knee, .064, .055, pants)
            m.ball(knee, .055, pants, sub=1)
            m.limb(knee, ank, .055, .047, pants)
            m.bbox(sx * .094, -.025, G, .1, .18, .062, shoes, r=.025)
            m.ball(V(sx * .094, -.1, G + .03), .05, shoes, s=(1, .95, .7))      # punta arrotondata
            if sole: m.bbox(sx * .094, -.03, G, .104, .23, .014, sole, r=.005)
        m.bbox(0, 0, .37, .25, .16, .11, pants, r=.04)                          # bacino

    def trunk(top, belt=None, buckle=None):
        m.cyl(0, 0, TORSO_Z0, TORSO_R0, TORSO_R1, TORSO_Z1 - TORSO_Z0, top, seg=16, sy=TORSO_SY)
        m.ball(V(0, 0, TORSO_Z1), TORSO_R1, top, sub=2, s=(1.02, TORSO_SY, .32))   # spalle tonde
        if belt:
            m.cyl(0, 0, .44, .132, .132, .045, belt, seg=16, sy=.67)
            m.bbox(0, -.09, .44, .045, .012, .045, buckle or M['gold'], r=.006)

    def head(skin=sk, hair=None, brows=None, mouth=True, ears=True, face=True):
        m.cyl(0, 0, .76, .05, .048, .1, skin, seg=10)                           # collo
        if not face: return
        m.ball(HEAD, .128, skin, sub=3, s=(.95, 1, 1.02))
        m.ball(V(0, -.03, .895), .095, skin, sub=2, s=(.95, .92, .72))           # mandibola
        m.ball(V(0, -.127, .935), .022, skin, sub=1, s=(.8, 1, 1.25))           # naso
        if ears:
            for sx in (-1, 1): m.ball(V(sx * .121, .008, .945), .03, skin, sub=1, s=(.45, .8, 1))
        for sx in (-1, 1):
            m.ball(V(sx * .045, -.111, .968), .023, M['white'], sub=2, s=(1, .5, 1.05))
            m.ball(V(sx * .043, -.122, .966), .012, M['eye'], sub=1, s=(1, .55, 1.1))
            if brows: m.bbox(sx * .047, -.121, .993, .052, .016, .014, brows, r=.005, ry=sx * .18)
        if mouth: m.bbox(0, -.117, .878, .048, .012, .011, M['mouth'], r=.004)

    def tie(x, z0, z1, w, mm, depth=.012):
        plate([(-w / 2, z1 - z0), (w / 2, z1 - z0), (w * .7, 0), (0, -.025), (-w * .7, 0)], x, z0, mm, depth)

    def lapels(mm, z=.66, depth=.016):
        for sx in (-1, 1):                                                       # baveri lungo la V
            plate([(sx * .022, .1), (sx * .052, .1), (sx * -.02, -.1), (sx * -.045, -.1)], sx * .048, z, mm, depth)

    if fid == 'BIANCHI':
        # il politico: completo blu, cravatta rossa, valigetta, indica la piazza
        suit = mat('Abito_Blu', '#1f2f55', .55); hair = mat('Capelli', '#2a1e16', .6)
        legs(suit, M['black'])
        trunk(suit)
        m.cyl(0, 0, .35, .168, .14, .13, suit, seg=16, sy=.72)                   # falde della giacca
        plate([(-.075, .1), (.075, .1), (0, -.1)], 0, .66, M['white'], .006)     # camicia
        tie(0, .5, .74, .034, M['red'], .016)
        m.bbox(0, torso_front(0, .745) - .008, .725, .042, .02, .032, M['red'], r=.008)   # nodo
        lapels(mat('Bavero_Blu', '#2a3d6b', .5))
        for z in (.49, .55): m.ball(V(0, torso_front(0, z) - .006, z), .011, M['gold'], sub=1)
        plate([(-.022, .012), (.022, .012), (.022, -.012), (-.022, -.012)], .095, .7, M['gold'], .016)  # pochette
        head(hair=hair, brows=hair)
        m.ball(V(0, .035, 1.0), .134, hair, sub=2, s=(1, .95, .76))              # capelli
        m.ball(V(-.04, -.055, 1.045), .07, hair, sub=2, s=(1.35, .8, .45))       # ciuffo con la riga
        for sx in (-1, 1):                                                       # occhiali d'oro
            for dz in (-.017, .017):
                m.bbox(sx * .045, -.128, .966 + dz - .003, .056, .007, .006, M['gold'], r=.002)
            m.bbox(sx * .073, -.128, .949, .006, .007, .036, M['gold'], r=.002)
        m.bbox(0, -.13, .975, .03, .006, .006, M['gold'], r=.002)
        p = arm(-1, V(-.25, -.1, .64), V(-.25, -.24, .73), suit, sk, cuff=M['white'])   # indica avanti
        m.limb(p + V(0, -.02, .01), p + V(0, -.085, .022), .013, .011, sk, seg=6)
        h = arm(1, V(.225, .02, .6), V(.245, 0, .47), suit, sk, cuff=M['white'])
        m.bbox(h.x + .005, h.y, .2, .06, .25, .19, M['leather'], r=.018)          # valigetta
        m.bbox(h.x + .005, h.y, .39, .018, .08, .04, M['gold'], r=.006)
        m.bbox(h.x + .005, h.y - .126, .3, .012, .03, .03, M['gold'], r=.004)

    elif fid == 'MANO_NERA':
        # il boss: cappotto lungo, fedora, baffi, sigaro, pistola puntata
        coat = mat('Cappotto_Nero', '#17171a', .5); lapel = mat('Bavero', '#2a2a30', .45)
        legs(mat('Pantaloni_Grigi', '#3a3a40', .6), M['black'])
        trunk(coat)
        m.cyl(0, 0, .23, .19, .145, .25, coat, seg=16, sy=.74)                   # falde del cappotto
        m.bbox(0, -.118, .23, .012, .02, .24, M['black'], r=.004, rx=-.12)       # spacco davanti
        plate([(-.07, .1), (.07, .1), (0, -.1)], 0, .66, M['black'], .006)        # camicia nera
        tie(0, .55, .74, .03, M['white'], .014)                                 # cravatta bianca
        lapels(lapel)
        for sx in (-1, 1):
            for z in (.5, .57): m.ball(V(sx * .06, torso_front(.06, z) - .006, z), .01, M['gold'], sub=1)
        plate([(-.02, .01), (.02, .01), (.025, -.012), (-.025, -.012)], .095, .7, M['red'], .016)
        m.cyl(0, 0, .775, .075, .07, .045, M['red'], seg=12)                     # sciarpa
        plate([(-.02, .0), (.02, .0), (.024, -.16), (-.024, -.16)], -.06, .76, M['red'], .016)
        head(brows=M['black'])
        m.ball(V(0, -.121, .9), .05, M['black'], sub=2, s=(1, .35, .28))         # baffi
        m.limb(V(.03, -.12, .88), V(.07, -.19, .87), .008, .008, M['leather'], seg=6)   # sigaro
        m.ball(V(.07, -.19, .87), .009, M['lamp'], sub=1)
        m.cyl(0, .005, 1.005, .2, .2, .014, coat, seg=20, rx=.06)                # fedora: tesa
        m.cyl(0, .01, 1.015, .115, .09, .085, coat, seg=16, rx=.06)              # cupola
        m.ball(V(0, .015, 1.1), .09, coat, sub=2, s=(1, 1, .3))
        m.cyl(0, .01, 1.018, .117, .112, .028, M['red'], seg=16, rx=.06)         # fascia rossa
        p = arm(-1, V(-.24, -.1, .6), V(-.2, -.24, .62), coat, sk, cuff=M['white'])   # pistola puntata
        m.bbox(p.x, p.y - .005, p.z - .07, .03, .04, .07, M['iron'], r=.008, rx=-.25)  # calcio
        m.limb(p + V(0, -.01, .02), p + V(0, -.15, .025), .016, .014, M['iron'], seg=8)
        m.bbox(p.x, p.y - .06, p.z + .022, .025, .1, .02, M['iron'], r=.006)
        arm(1, V(.245, .03, .6), V(.19, -.035, .47), coat, coat)                 # mano in tasca

    elif fid == 'STRADA':
        # il capobanda: felpa, bandana sul viso, cappellino al contrario, mazza in spalla
        hood = mat('Felpa', '#c0561a', .85); jeans = mat('Jeans', '#2d4a7a', .8)
        cap = mat('Cappellino', '#1a1a1a', .7); sk2 = M['skin2']
        legs(jeans, M['white'], sole=fc)
        for sx in (-1, 1): m.cyl(sx * .094, -.005, .1, .052, .05, .03, jeans, seg=10)   # risvolti
        trunk(hood)
        m.cyl(0, 0, .36, .168, .14, .13, hood, seg=16, sy=.72)                   # orlo della felpa
        plate([(-.085, .05), (.085, .05), (.07, -.05), (-.07, -.05)], 0, .52, mat('Felpa_Tasca', '#a8481a', .85), .016)
        for sx in (-1, 1):
            plate([(-.005, 0), (.005, 0), (.005, -.12), (-.005, -.12)], sx * .03, .75, M['white'], .014)  # lacci
        m.ball(V(0, .07, .79), .11, hood, sub=2, s=(1.35, .75, .55))            # cappuccio abbassato
        head(skin=sk2, brows=M['black'], mouth=False)
        beard = mat('Barba', '#1c140e', .8)
        m.ball(V(0, -.012, .885), .112, beard, sub=2, s=(1.02, 1.08, .55))       # barba
        m.bbox(0, -.123, .9, .05, .012, .01, M['mouth'], r=.004)
        m.ball(V(0, .012, 1.01), .136, cap, sub=2, s=(.98, 1, .64))               # cappellino
        m.bbox(0, .13, 1.0, .13, .1, .014, cap, r=.006, rx=-.2)                  # visiera dietro
        m.bbox(0, -.12, 1.01, .05, .02, .02, fc, r=.005)                        # toppa
        arm(-1, V(-.245, -.02, .6), V(-.265, -.05, .47), hood, sk2, cuff=fd)   # pugno chiuso
        h = arm(1, V(.29, -.06, .64), V(.23, -.12, .78), hood, sk2, cuff=fd)   # mazza in spalla
        d = V(.12, .62, .78).normalized()
        m.limb(h - d * .09, h + d * .12, .017, .022, M['wood'], seg=8)
        m.limb(h + d * .12, h + d * .47, .022, .043, M['wood'], seg=10)
        m.ball(h + d * .47, .043, M['wood'], sub=1, s=(1, 1, 1))
        m.limb(h - d * .1, h - d * .08, .024, .024, M['black'], seg=8)          # pomolo
        m.limb(h + d * .02, h + d * .1, .02, .021, M['black'], seg=8)           # nastro

    elif fid == 'ORDINE':
        # l'agente antisommossa: armatura, casco con visiera, scudo e manganello alzato
        arm_m = mat('Armatura_Verde', '#2f5a32', .45, .2); dk = mat('Tuta_Scura', '#1c1f22', .6)
        visor = mat('Visiera', '#101820', .05, .3, emit='#60ff90', estr=0.6, night=False)
        legs(dk, M['black'])
        trunk(dk, belt=M['black'], buckle=M['metal'])
        for sx in (-1, 1):
            m.bbox(sx * .086, -.06, .2, .09, .03, .12, arm_m, r=.012, rx=-.06)   # ginocchiere
            m.bbox(sx * .086, -.035, .3, .1, .05, .1, arm_m, r=.015)              # cosciali
            m.bbox(sx * .12, -.075, .41, .04, .03, .05, dk, r=.008)               # tasche del cinturone
        m.bbox(0, -.05, .5, .27, .12, .26, arm_m, r=.035)                        # pettorale
        m.bbox(0, -.11, .66, .08, .012, .05, M['gold'], r=.006)                  # distintivo
        m.bbox(0, -.112, .55, .2, .012, .018, fc, r=.005)                        # banda di fazione
        for sx in (-1, 1): m.ball(V(sx * .2, 0, .78), .085, arm_m, sub=2, s=(1, 1, .7))   # spallacci
        head(face=False)
        m.ball(V(0, .005, .965), .143, arm_m, sub=3, s=(1, 1.02, .95))           # casco
        m.cyl(0, .02, .85, .13, .14, .07, arm_m, seg=16, sy=.95)                 # paranuca
        m.bbox(0, 0, 1.08, .03, .22, .025, arm_m, r=.01)                         # cresta
        m.bbox(0, -.115, .905, .2, .06, .095, visor, r=.02)                      # visiera
        p = arm(-1, V(-.25, -.08, .6), V(-.22, -.2, .58), dk, dk)              # scudo
        sh = mat('Scudo', '#8ea3b0', .2, .4)
        Rs = .55
        m.bbox(p.x - .03, p.y - .05, .18, .3, .03, .56, sh, r=.015, rz=Rs)
        m.bbox(p.x - .03 - .009, p.y - .065, .62, .3, .012, .045, fc, r=.004, rz=Rs)
        m.bbox(p.x - .03 - .009, p.y - .065, .4, .3, .012, .05, M['white'], r=.004, rz=Rs)
        h = arm(1, V(.28, -.02, .7), V(.27, -.08, .87), dk, dk)               # manganello alzato
        d = V(.06, .3, 1).normalized()
        m.limb(h - d * .06, h + d * .33, .016, .019, M['black'], seg=8)
        m.limb(h + d * .04, h + d * .055, .03, .03, M['black'], seg=8)          # impugnatura a T
    return m.mesh(f'Truppa_{fid}')


def flag(fid, M, FM, FD):
    m = MB2()
    m.cyl(0, 0, 0, .1, .09, .03, FD[fid], seg=10)
    m.cyl(0, 0, 0, .012, .012, .78, M['iron'], seg=6)
    m.sph(0, 0, .8, .026, M['gold'], sub=1)
    m.cloth(.012, .5, .3, .18, FM[fid])
    m.cloth(.012, .515, .3, .02, M['gold'], nz=1)                                    # banda d'oro
    return m.mesh(f'Bandiera_{fid}')


# ── Dadi ────────────────────────────────────────────────────────────────────
PIPS = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)],
        4: [(-1, -1), (1, -1), (-1, 1), (1, 1)], 5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)],
        6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}
FACE_AXIS = {1: ('z', 1), 6: ('z', -1), 2: ('y', -1), 5: ('y', 1), 3: ('x', 1), 4: ('x', -1)}


def die(name, body_m, pip_m):
    m = MB2(); m.bbox(0, 0, -.5, 1, 1, 1, body_m, r=.14, seg=3)
    for val, pts in PIPS.items():
        ax, sgn = FACE_AXIS[val]
        for u, v in pts:
            p = {'x': Vector((sgn * .5, u * .26, v * .26)), 'y': Vector((u * .26, sgn * .5, v * .26)),
                 'z': Vector((u * .26, v * .26, sgn * .5))}[ax]
            scale = {'x': (.25, 1, 1), 'y': (1, .25, 1), 'z': (1, 1, .25)}[ax]
            m.sph(p.x, p.y, p.z, .095, pip_m, sub=2, sx=scale[0], sy=scale[1], sz=scale[2])
    return m.mesh(name)


# ── Arena dello scontro ─────────────────────────────────────────────────────
def arena(M, FD):
    m = MB2()
    m.cyl(0, 0, -.35, 3.35, 3.2, .35, M['stone'], seg=32)                             # basamento
    m.cyl(0, 0, -.02, 3.2, 3.2, .02, M['stone2'], seg=32)                             # cordolo
    for ring in range(3):                                                            # porfido a ventaglio
        r0, r1 = .9 + ring * .75, .9 + (ring + 1) * .75 - .04
        n = 12 + ring * 8
        for k in range(n):
            a0, a1 = 2 * PI * k / n + .01, 2 * PI * (k + 1) / n - .01
            pts = [(r0 * math.cos(a0), r0 * math.sin(a0)), (r1 * math.cos(a0), r1 * math.sin(a0)),
                   (r1 * math.cos(a1), r1 * math.sin(a1)), (r0 * math.cos(a1), r0 * math.sin(a1))]
            m.prism(pts, 0, .03 + .012 * ((k * 7 + ring) % 3), M['cobble'])
    m.cyl(0, 0, 0, .86, .86, .05, M['stone2'], seg=24)                              # tondo centrale
    # vassoio dei dadi (panno rosso scuro con bordo in legno)
    m.bbox(0, 0, .05, 2.3, 1.25, .05, M['wood'], r=.04)
    m.bbox(0, 0, .1, 2.1, 1.05, .01, M['felt'], r=.02)
    for sx in (-1, 1):
        m.bbox(sx * 1.12, 0, .1, .06, 1.25, .1, M['wood'], r=.02)
    for sy in (-1, 1):
        m.bbox(0, sy * .6, .1, 2.3, .06, .1, M['wood'], r=.02)
    # lampioni in ghisa ai quattro angoli diagonali
    for a in (PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4):
        x, y = 2.85 * math.cos(a), 2.85 * math.sin(a)
        m.cyl(x, y, 0, .09, .07, .18, M['iron'], seg=8)
        m.cyl(x, y, .18, .03, .025, 1.7, M['iron'], seg=8)
        m.cyl(x, y, 1.86, .1, .06, .07, M['iron'], seg=8)
        m.cyl(x, y, 1.93, .075, .1, .2, M['lamp'], seg=8)
        m.cyl(x, y, 2.13, .13, 0, .1, M['iron'], seg=8)
    # piedistalli degli schieramenti (sinistra = attacco, destra = difesa)
    for sx in (-1, 1):
        m.cyl(sx * 2.05, 0, .0, .82, .86, .1, M['stone2'], seg=8, rz=PI / 8)
    return m.mesh('Arena')


# ── Export (stesso formato di export_gltf.py: vertex color + VC/VC_Glow) ────
def bake_to(me_src, name, ns):
    sc = bpy.context.scene
    tmp = bpy.data.objects.new('__tmp', me_src); sc.collection.objects.link(tmp)
    me = ns['bake']([tmp], name)
    bpy.data.objects.remove(tmp)
    return me


def export(objs, path, ns):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    ns['export_glb'](objs, path)


def render_lineup(figs, flags, path):
    sc = bpy.data.scenes.new('Dominio_Truppe_v2')
    r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = 1600, 700
    sc.cycles.samples = 64; sc.cycles.device = 'CPU'
    try: sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    w = bpy.data.worlds.new('V2_W'); sc.world = w
    try: w.node_tree.nodes['Background'].inputs[0].default_value = hexc('#0c0d12')
    except Exception: pass
    fl = MB2(); fl.cyl(0, 0, -.05, 9, 9, .05, mat('Pavimento_Studio', '#17181c', .35), seg=40)
    sc.collection.objects.link(bpy.data.objects.new('Pav', fl.mesh('Pav_v2')))
    for i, f in enumerate(FACTION_ORDER):
        x = (i - 1.5) * 1.05
        o = bpy.data.objects.new('F_' + f, figs[f]); sc.collection.objects.link(o); o.location = (x, 0, 0); o.rotation_euler[2] = .25 - i * .12
        b = bpy.data.objects.new('B_' + f, flags[f]); sc.collection.objects.link(b); b.location = (x - .38, .3, 0)
    cd = bpy.data.cameras.new('C'); cd.lens = 50; co = bpy.data.objects.new('C', cd); sc.collection.objects.link(co)
    co.location = (0, -6.0, 1.7); co.rotation_euler = (Vector((0, 0, .55)) - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    for nm, loc, en, size, col in (('K', (-2.5, -3.5, 3.5), 700, 2.5, (1, .92, .85)), ('F', (3.5, -2.5, 1.5), 180, 3, (.75, .85, 1)), ('R', (0, 3, 2.5), 600, 4, (1, .7, .5))):
        ld = bpy.data.lights.new(nm, 'AREA'); ld.energy = en; ld.size = size; ld.color = col
        lo = bpy.data.objects.new(nm, ld); sc.collection.objects.link(lo); lo.location = loc
        lo.rotation_euler = (Vector((0, 0, .6)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    r.filepath = path
    bpy.ops.render.render(write_still=True, scene=sc.name)


def run(render=True):
    ens = {'__file__': os.path.join(HERE, 'export_gltf.py')}
    exec(open(os.path.join(HERE, 'export_gltf.py')).read(), ens)
    M, FM, FD = materials()
    figs = {f: smooth(figure(f, M, FM, FD)) for f in FACTION_ORDER}
    flags = {f: smooth(flag(f, M, FM, FD)) for f in FACTION_ORDER}
    dice = {'Dado_Attacco': die('Dado_Attacco_src', M['die_atk'], M['pip_light']),
            'Dado_Difesa': die('Dado_Difesa_src', M['die_def'], M['pip_dark'])}
    arena_me = arena(M, FD)

    sc = bpy.context.scene
    made = []
    def obj_of(me, name, loc=(0, 0, 0), soft=False):
        baked = bake_to(me, name, ens)
        if soft: smooth(baked)
        o = bpy.data.objects.new(name, baked); sc.collection.objects.link(o); o.location = loc
        made.append(o); return o

    models = os.path.join(GAME, 'public', 'models')
    export([obj_of(figs[f], f'Truppa_{f}', soft=True) for f in FACTION_ORDER] +
           [obj_of(flags[f], f'Bandiera_{f}', soft=True) for f in FACTION_ORDER], os.path.join(models, 'truppe.glb'), ens)
    export([obj_of(me, n) for n, me in dice.items()], os.path.join(models, 'dadi.glb'), ens)
    export([obj_of(arena_me, 'Arena')], os.path.join(models, 'arena.glb'), ens)

    stats = {n: (len(o.data.polygons)) for n, o in ((o.name, o) for o in made)}
    if render:
        render_lineup(figs, flags, os.path.join(HERE, 'renders', 'truppe_v2.png'))
    return stats


if __name__ == '__main__':
    print(run(render='--no-render' not in sys.argv))
