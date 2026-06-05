import { isBridgeRunning } from "../packages/shared/src/bridge/health-check";
import { DEFAULT_BRIDGE_IMAP } from "../packages/shared/src/bridge/types";

async function main(): Promise<void> {
  const host = process.argv[2] ?? DEFAULT_BRIDGE_IMAP.host;
  const port = Number(process.argv[3] ?? DEFAULT_BRIDGE_IMAP.port);

  console.log(`Checking Proton Mail Bridge at ${host}:${port}...`);
  const running = await isBridgeRunning({ host, port });

  if (running) {
    console.log("Bridge is reachable.");
    process.exit(0);
  }

  console.error("Bridge is not reachable. Open Proton Mail Bridge and ensure it is running.");
  process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
