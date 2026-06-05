import { createConnection } from "node:net";

export type BridgeHealthOptions = {
  host: string;
  port: number;
  timeoutMs?: number;
};

export function isBridgeRunning(options: BridgeHealthOptions): Promise<boolean> {
  const { host, port, timeoutMs = 3000 } = options;

  return new Promise((resolve) => {
    const socket = createConnection({ host, port });

    const cleanup = () => {
      socket.removeAllListeners();
      socket.destroy();
    };

    const timer = setTimeout(() => {
      cleanup();
      resolve(false);
    }, timeoutMs);

    socket.once("connect", () => {
      clearTimeout(timer);
      cleanup();
      resolve(true);
    });

    socket.once("error", () => {
      clearTimeout(timer);
      cleanup();
      resolve(false);
    });
  });
}
