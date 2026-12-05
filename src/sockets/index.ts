import { Socket } from "socket.io-client";
import { registerDeviceSocketEvents } from "../ipc/devices.sockets.js";
import { BrowserWindow } from "electron";


export function registerSocketEvents(socket: Socket){
    registerDeviceSocketEvents(socket);
}


export function broadcastToAllWindows(channel: string, data: unknown){
    for (const win of BrowserWindow.getAllWindows()){
        win.webContents.send(channel, data);
    }
}