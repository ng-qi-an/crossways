import { createAuthClient } from "better-auth/client";
import { electronClient } from "@better-auth/electron/client";
import { storage } from "@better-auth/electron/storage";
import { app } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Store from 'electron-store';
import * as dotenv from "dotenv";

const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(moduleDirectory, "..");
const envPath = path.join(
  projectRoot,
  app.isPackaged ? ".env.production" : ".env.development",
);

dotenv.config({ path: envPath });

export const apiBaseURL = process.env.CROSSWAYS_CLOUD_API_URL;
const webBaseURL = process.env.CROSSWAYS_WEB_URL;

if (!apiBaseURL || !webBaseURL) {
  throw new Error(
    `CROSSWAYS_CLOUD_API_URL and CROSSWAYS_WEB_URL must be set (loaded env file: ${envPath}).`,
  );
}

export const authClient = createAuthClient({
  baseURL: apiBaseURL,
  fetchOptions: {
    onSuccess: (ctx) =>{
      const token = ctx.response.headers.get("set-auth-token")
      if (token){
        const store = new Store();
        store.set("bearer_token", token)
      }
    },
    auth: {
      type:"Bearer",
      token: (): string => {
        const store = new Store();
        return String(store.get("bearer_token") ?? "");
      }
    }
  },
  plugins: [
    electronClient({
      signInURL: new URL("/auth/sign-in", webBaseURL),
      protocol: {
        scheme: "com.ngqian.crossways",
      },
      storage: storage(),
    }),
  ],
});
