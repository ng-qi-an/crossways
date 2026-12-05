import { ipcRenderer } from "electron";

export const devicePreloadIPCs = {
    deviceGetFromRoot: () => ipcRenderer.invoke("deviceGetFromRoot"),
    deviceGetPhysicalName: () => ipcRenderer.invoke("deviceGetPhysicalName"),
    deviceCreate: (body: { name: string, icon: string, colour: string }) => ipcRenderer.invoke("deviceCreate", body),
    deviceGetIsConnected: () => ipcRenderer.invoke("deviceGetIsConnected"),
    deviceGetAll: () => ipcRenderer.invoke("deviceGetAll"),
    deviceRegistered: () => ipcRenderer.invoke("deviceRegistered"),
    onDeviceConnected: (callback: (data: any) => void) => {
        ipcRenderer.removeAllListeners("onDeviceConnected");
        ipcRenderer.on("onDeviceConnected", (_event, data) => {
            callback(data);
        });
    },
    onDevicesChanged: (callback: (data: any) => void) => {
        ipcRenderer.removeAllListeners("onDevicesChanged");
        ipcRenderer.on("onDevicesChanged", (_event, data) => {
            callback(data);
        });
    },
    onDeviceDisconnected: (callback: (data: any) => void) => {
        ipcRenderer.removeAllListeners("onDeviceDisconnected");
        ipcRenderer.on("onDeviceDisconnected", (_event, data) => {
            callback(data);
        })
    }
}