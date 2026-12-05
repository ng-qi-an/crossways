import { broadcastToAllWindows } from '../sockets/index.js';
import { ipcMain } from 'electron';
import { Socket } from "socket.io-client";

function getIsDeviceConnected(getSocket: () => Socket | null){
    return getSocket()?.connected ?? false;
}

function getAllDevices(getSocket: () => Socket | null){
    const socket = getSocket();
    if (!socket?.connected){
        return null;
    }
    socket.emit("device:getAllDevices");
}

export function loadDeviceSocketIPCs(getSocket: () => Socket | null){
    ipcMain.handle("deviceGetIsConnected", () => getIsDeviceConnected(getSocket));
    ipcMain.handle("deviceGetAll", () => getAllDevices(getSocket));
}


export function registerDeviceSocketEvents(socket: Socket){
    socket.on("device:connected", (data) => {
        broadcastToAllWindows("onDeviceConnected", data);
    });
    socket.on("device:deviceListChanged", (data) => {
        broadcastToAllWindows("onDevicesChanged", data);
    });
}