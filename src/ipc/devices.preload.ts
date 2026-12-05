import { ipcRenderer } from "electron";

export const devicePreloadIPCs = {
    deviceGetFromRoot: () => ipcRenderer.invoke("deviceGetFromRoot"),
    deviceGetPhysicalName: () => ipcRenderer.invoke("deviceGetPhysicalName"),
    deviceCreate: (body: { name: string, icon: string, colour: string }) => ipcRenderer.invoke("deviceCreate", body),
    deviceGetAll: () => ipcRenderer.invoke("deviceGetAll"),
    connectSocket: () => ipcRenderer.invoke("connectSocket"),
    connectDevice: (deviceId: string) => ipcRenderer.invoke("deviceConnect", deviceId),
    onDeviceConnected: (callback: (data: any) => void) => {
        ipcRenderer.on("onDeviceConnected", (_event, data) => {
            callback(data);
        });
    },
    onDevicesChanged: (callback: (data: any) => void) => {
        ipcRenderer.on("onDevicesChanged", (_event, data) => {
            callback(data);
        });
    }
}