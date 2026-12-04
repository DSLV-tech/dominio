// Test del layout sui telefoni (MIGLIORIE.md, voce 10): `npm run test:layout`.
// Gira sul server di sviluppo (porta dedicata, così non urta `npm run dev`).
import { defineConfig } from '@playwright/test';

const PORT = 5199;

export default defineConfig({
  testDir: 'e2e',
  timeout: 90_000,
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    browserName: 'chromium',
    // niente WebGL: carta 2D e dadi 2D (il ripiego del gioco), deterministici e
    // veloci; nel browser senza GPU l'arena 3D impiega troppo a ogni scontro
    launchOptions: { args: ['--disable-gpu', '--disable-3d-apis'] },
  },
  webServer: {
    command: `npx vite --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
