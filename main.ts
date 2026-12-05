import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { app, BrowserWindow, ipcMain } from 'electron';
import { authClient } from './auth-client.js';
import { loadDeviceIPC } from './src/ipc/devices.js';
import { io, Socket } from 'socket.io-client';
import Store from 'electron-store';
import { loadDeviceSocketIPCs } from './src/ipc/devices.sockets.js';
import { broadcastToAllWindows, registerSocketEvents } from './src/sockets/index.js';

authClient.setupMain();

const __dirname: string = path.dirname(fileURLToPath(import.meta.url));
let socket: Socket | null = null;
const store = new Store();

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

function connectSocket(){
  if (!store.get('rootId')){
    console.error('Root ID not found in store. Cannot connect socket.');
    return;
  }
  if (socket) {
    console.log('[main] Socket already connected');
    return;
  }
  const s = io(process.env.CROSSWAYS_CLOUD_API_URL, {
    auth: async (cb) => {
      const token = await store.get("bearer_token") as string || "";
      cb({ token });
    },
  })
  socket = s;
  registerSocketEvents(s);
  s.on("connect", ()=>{
    console.log("[main] Socket connected");
    s.emit("device:connect", {rootId: store.get("rootId") as string})
  })
  s.on("disconnect", (reason) => {
    console.log("[main] Socket disconnected:", reason);
    broadcastToAllWindows("onDeviceDisconnected", { reason });
  })
}


function createMainWindow(): BrowserWindow {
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
  loadDeviceSocketIPCs(() => socket);
  if (store.get("rootId")){
    connectSocket();
  }
  createMainWindow();
  ipcMain.handle("deviceRegistered", ()=>{
    connectSocket();
  })
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});