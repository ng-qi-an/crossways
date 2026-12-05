import { ipcMain } from 'electron';
import Store from 'electron-store';
import cp from 'node:child_process';
import os from 'node:os';
import { apiBaseURL, authClient } from '../../auth-client.js';

const store = new Store();

async function getDeviceFromRoot(_event: Electron.IpcMainInvokeEvent){
    const rootId = store.get("rootId") as string;
    if (!rootId) {
        return null;
    }
    try {
        const { data, error } = await authClient.$fetch(`${apiBaseURL}/devices/get/root/${rootId}`)
        if (error){
            if (error.status === 404){
                return null;
            } else {
                throw new Error(`[${error.status}] ${error.statusText}${error.message ? `: ${error.message}` : ""}`);
            }
        }
        const device = data;
        return device;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error("Unknown error occured");
    }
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

async function createDevice(_event: Electron.IpcMainInvokeEvent, body: { name: string, icon: string, colour: string }){
    if (!body.name || !body.icon || !body.colour){
        throw new Error("Missing required fields for device creation");
    }
    const rootId = crypto.randomUUID()
    try {
        const { data, error } = await authClient.$fetch(`${apiBaseURL}/devices/create`, {
            headers: {
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({
                name: body.name,
                type: process.platform,
                rootId,
                icon: body.icon,
                colour: body.colour

            })
        })
        if (error){
            throw new Error(`[${error.status}] ${error.statusText}${error.message ? `: ${error.message}` : ""}`);
        }
        store.set("rootId", rootId);
        const device = data;
        return device;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error("Unknown error occured");
    }
}

export async function loadDeviceIPC(){
    ipcMain.handle("deviceGetFromRoot", getDeviceFromRoot);
    ipcMain.handle("deviceGetPhysicalName", getPhysicalDeviceName);
    ipcMain.handle("deviceCreate", createDevice);
}