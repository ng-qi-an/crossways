import { ipcMain } from 'electron';
import { Socket } from "socket.io-client";

function withSocket<A extends unknown[]>(socket: Socket, fn: (event: Electron.IpcMainInvokeEvent, socket: Socket, ...args: A) => void) {
    return (event: Electron.IpcMainInvokeEvent, ...args: A) => fn(event, socket, ...args);
}

function connectDevice(_event: Electron.IpcMainInvokeEvent, socket: Socket, rootId: string){
    socket.emit("device:connect", {rootId})
}

function getAllDevices(_event: Electron.IpcMainInvokeEvent, socket: Socket){
    socket.emit("device:getAllDevices")
}

export function loadDeviceSocketIPCs(socket: Socket){
    ipcMain.handle("deviceConnect", withSocket(socket, connectDevice));
    ipcMain.handle("deviceGetAll", withSocket(socket, getAllDevices));
}

export function registerDeviceSocketEvents(socket: Socket, window: Electron.BrowserWindow){
    socket.on("device:connected", (data) => {
        window.webContents.send("onDeviceConnected", data);
    });
    socket.on("device:deviceListChanged", (data) => {
        window.webContents.send("onDevicesChanged", data);
    })
}