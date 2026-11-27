import { ipcMain } from 'electron';
import Store from 'electron-store';
import cp from 'node:child_process';
import os from 'node:os';

const store = new Store();

async function getDeviceFromRoot(_event: Electron.IpcMainInvokeEvent){
    const rootId = store.get("rootId") as string;
    if (!rootId) {
        return null;
    }
    const response = await fetch(`${process.env.CROSSWAYS_CLOUD_API_URL}/devices/get/root`)
    if (!response.ok){
        if (response.status === 404){
            return null;
        } else {
            throw new Error(`Failed to get device: ${response.statusText}, ${response.body}`);
        }
    }
    const device = await response.json();
    return device;
}

async function getPhysicalDeviceName(_event: Electron.IpcMainInvokeEvent){
    switch (process.platform) {
        case "win32":
        return process.env.COMPUTERNAME;
        case "darwin":
        return cp.execSync("scutil --get ComputerName").toString().trim();
        case "linux":
        const prettyname = cp.execSync("hostnamectl --pretty").toString().trim();
        return prettyname === "" ? os.hostname() : prettyname;
        default:
        return os.hostname();
    }
}

export async function loadDeviceIPC(){
    ipcMain.handle("deviceGetFromRoot", getDeviceFromRoot);
    ipcMain.handle("deviceGetPhysicalName", getPhysicalDeviceName);
}