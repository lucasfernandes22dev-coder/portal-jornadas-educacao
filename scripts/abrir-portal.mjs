import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { setTimeout } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const portalUrl = "http://127.0.0.1:3000";
let server;

async function serverStatus() {
  try {
    const response = await fetch(portalUrl, { signal: AbortSignal.timeout(2500) });
    const html = await response.text();
    return response.ok && html.includes("Protótipo local do Portal das Jornadas de Educação da SEE-PB.")
      ? "portal"
      : "outro";
  } catch {
    return "indisponivel";
  }
}

function openBrowser() {
  console.log(`Portal pronto: ${portalUrl}`);
  if (process.argv.includes("--sem-navegador")) return;
  const browser = spawn("rundll32.exe", ["url.dll,FileProtocolHandler", portalUrl], {
    windowsHide: true,
    stdio: "ignore",
  });
  browser.on("error", () => console.log(`Abra este endereço no navegador: ${portalUrl}`));
  browser.unref();
}

function stopServer() {
  if (!server || server.exitCode !== null) return;
  // Encerra somente a árvore do servidor iniciado por este lançador.
  spawnSync("taskkill.exe", ["/PID", String(server.pid), "/T", "/F"], {
    windowsHide: true,
    stdio: "ignore",
  });
}

async function main() {
  const status = await serverStatus();
  if (status === "portal") {
    console.log("O portal já está em execução. Reutilizando a janela existente.");
    openBrowser();
    return;
  }
  if (status === "outro") {
    throw new Error("A porta 3000 está sendo usada por outro aplicativo. Feche-o e tente novamente.");
  }
  let nextCli;
  try {
    nextCli = createRequire(new URL("../package.json", import.meta.url)).resolve("next/dist/bin/next");
  } catch {
    throw new Error("Dependências ausentes. Na pasta do projeto, execute npm ci e tente novamente.");
  }
  console.log("Iniciando o Portal das Jornadas de Educação...");
  console.log("Mantenha esta janela aberta. Para encerrar, pressione Ctrl+C ou feche a janela.\n");
  server = spawn(process.execPath, [nextCli, "dev", "--hostname", "127.0.0.1", "--port", "3000"], {
    cwd: projectRoot,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "inherit",
  });
  let startupError;
  server.on("error", (error) => { startupError = error; });
  server.on("exit", (code) => { process.exitCode = code || 0; });
  const deadline = Date.now() + 180000;
  while (Date.now() < deadline) {
    if (startupError) throw startupError;
    if (server.exitCode !== null) throw new Error("O servidor encerrou antes de abrir. Confira as mensagens acima.");
    if (await serverStatus() === "portal") {
      openBrowser();
      return;
    }
    await setTimeout(600);
  }
  throw new Error("O portal demorou mais de três minutos para iniciar. Confira as mensagens e tente novamente.");
}

process.on("SIGINT", () => { stopServer(); process.exit(0); });
process.on("SIGTERM", () => { stopServer(); process.exit(0); });
main().catch((error) => {
  console.error(`\n${error.message}`);
  stopServer();
  process.exitCode = 1;
});
