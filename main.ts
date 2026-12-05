import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, ipcMain } from 'electron';
import { authClient } from './auth-client.js';
import { loadDeviceIPC } from './src/ipc/devices.js';
import { io, Socket } from 'socket.io-client';
import Store from 'electron-store';
import { loadDeviceSocketIPCs, registerDeviceSocketEvents } from './src/ipc/devices.sockets.js';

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

function createWindow(): BrowserWindow {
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
  return win;
}

app.whenReady().then(() => {
  loadDeviceIPC();
  let window = createWindow();
  let socket: Socket | null;
  ipcMain.handle("connectSocket", ()=>{
    socket?.disconnect();
    socket = null;
    console.log("[main] Connecting new socket...")
    const store = new Store();
    socket = io(process.env.CROSSWAYS_CLOUD_API_URL, {
      auth: async (cb) => {
        const token = await store.get("bearer_token") as string || "";
        cb({ token });
      },
    })
    socket.on("connect", () => {
      console.log("[main] Socket connected");
      loadDeviceSocketIPCs(socket!);
      registerDeviceSocketEvents(socket!, window);
      socket!.emit("device:connect", {rootId: store.get("rootId") as string})
    })
  })

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      window = createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});