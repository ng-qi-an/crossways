import type { authClient } from "../auth-client.js";
import type { CrosswaysAPI } from "../preload.cjs";

declare global {
  type Bridges = typeof authClient.$Infer.Bridges;

  interface Window extends Bridges {
    crossways: CrosswaysAPI;
  }
}

export {};
