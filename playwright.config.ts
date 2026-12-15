import { defineConfig, devices } from '@playwright/test';

// Testy běží proti sestavenému webu (npm run build a statický server nad dist/ jako GitHub Pages), aby fungoval i Pagefind.
// Ne astro preview: pod ním Chromium přechod mezi stránkami většinou vynechal (scripts/staticky-server.mjs, K7a).
// Port 4322, aby se testy nepřipojily k běžícímu npm run dev (4321), kde Pagefind ani dist/ nejsou.
// PW_CHROMIUM_PATH umožní použít už nainstalovaný Chromium (např. v uzavřeném prostředí).
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;
// PW_PORT: jiný port, když na 4322 už běží server jiné kopie (worktree souběžného celku); jinak by se k němu testy připojily.
const PORT = process.env.PW_PORT || '4322';

export default defineConfig({
  testDir: 'tests/e2e',
  // Referenční snímky (tests/e2e/snimky.spec.ts): jeden soubor pro Mac i Linux, bez jména systému v cestě.
  // Referenční snímky zvlášť pro Mac (darwin) a Linux na GitHubu: Chromium na Linuxu sází text o kousek šířeji.
  snapshotPathTemplate: '{testDir}/snimky/{arg}-{platform}{ext}',
  timeout: 60_000,
  // Na GitHubu jeden opakovaný pokus: prohlídka profilu na 390 px tam asi jednou za běh uvázne v projedStranku
  // (60 s, pokaždé jiný profil), na Macu ani v Linuxu s CI=1 se to nestalo. Opakovaný test zpráva ukáže jako flaky.
  retries: process.env.CI ? 1 : 0,
  fullyParallel: true,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'cs-CZ',
    launchOptions: { executablePath },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { executablePath } } }],
  webServer: {
    command: `${process.env.PW_BEZ_BUILDU ? '' : 'npm run build && '}node scripts/staticky-server.mjs ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
