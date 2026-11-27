import { ipcRenderer } from "electron";

export const devicePreloadIPCs = {
    deviceGetFromRoot: () => ipcRenderer.invoke("deviceGetFromRoot"),
    deviceGetPhysicalName: () => ipcRenderer.invoke("deviceGetPhysicalName")
}