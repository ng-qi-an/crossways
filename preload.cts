import { contextBridge } from 'electron';
import { setupRenderer } from '@better-auth/electron/preload';

setupRenderer();

const api = {
  platform: process.platform,
};

contextBridge.exposeInMainWorld('crossways', api);