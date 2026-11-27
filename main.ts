import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow } from 'electron';
import { authClient } from './auth-client.js';
import { loadDeviceIPC } from './src/ipc/devices.js';

authClient.setupMain();

const __dirname: string = path.dirname(fileURLToPath(import.meta.url));

const isDev: boolean = !app.isPackaged;
const devServerURL: string =
  process.env.VITE_DEV_SERVER_URL ?? 'http://localhost:5173';

if (isDev && process.platform === 'win32') {
  const protocolRegistered = app.setAsDefaultProtocolClient(
    'com.ngqian.crossways',
    process.execPath,
    [path.resolve(__dirname, '..')],
  );

  if (!protocolRegistered) {
    console.error('Failed to register the Crossways protocol for development.');
  }
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.removeMenu();
  if (isDev) {
    win.webContents.openDevTools()
    win.loadURL(devServerURL);
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  loadDeviceIPC();

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});