import { contextBridge } from 'electron';
import { setupRenderer } from '@better-auth/electron/preload';
import { devicePreloadIPCs } from '@/ipc/devices.preload';

setupRenderer();

const api = {
  platform: process.platform,
  ...devicePreloadIPCs
};

contextBridge.exposeInMainWorld('crossways', api);

export type CrosswaysAPI = typeof api;