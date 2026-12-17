import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
    // Telas estáveis; o movimento tem cenário próprio em jornadas-institutional.spec.ts.
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
    },
  ],
  webServer: {
    command:
      "node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 120000,
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      PORTAL_DB_PATH: ".local/e2e.sqlite",
      PORTAL_TEST_MODE: "1",
      PORTAL_CERTIFICATES_PATH: ".local/certificados-e2e",
      PORTAL_UPLOADS_PATH: ".local/jornadas-artes-e2e",
    },
  },
});
