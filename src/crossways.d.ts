import type { authClient } from "../auth-client.js";

interface CrosswaysAPI {
  platform: NodeJS.Platform;
}

declare global {
  type Bridges = typeof authClient.$Infer.Bridges;

  interface Window extends Bridges {
    crossways: CrosswaysAPI;
  }
}

export {};
