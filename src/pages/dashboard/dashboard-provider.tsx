import { createContext, useContext, useEffect, useState } from "react";
import { type Device } from "../../lib/types";
import { toast } from "@/components/ui/toast";
type DashboardContextType = {
    loading: boolean;
    setLoading: (loading: boolean) => void;
    devices: Device[];
    setDevices: (devices: Device[]) => void;
    devicesLoading: boolean;
    setDevicesLoading: (loading: boolean) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const useDashboard = ()=> useContext(DashboardContext)!;

export default function DashboardProvider({children}: {children: React.ReactNode}){
    const [loading, setLoading] = useState(true);
    const [devices, setDevices] = useState<Device[]>([]);
    const [devicesLoading, setDevicesLoading] = useState(true);
    useEffect(()=>{
        window.crossways.onDeviceConnected((data)=>{
            if (data.error){
                toast.add({
                    title: "Device connection error",
                    description: data.error,
                    type: "error"
                })
            } else {
                window.crossways.deviceGetAll();
                window.crossways.onDevicesChanged((data: Device[])=>{
                    setDevicesLoading(false);
                    setDevices(data);
                })
                setLoading(false);
            }
        })
        window.crossways.connectSocket();
    }, [])
    return <DashboardContext.Provider value={{loading, setLoading, devices, setDevices, devicesLoading, setDevicesLoading}}>
        { loading ? <div className="flex flex-col items-center justify-center h-screen w-screen">
            <h1 className="font-title text-4xl">Crossways</h1>
        </div>
        : children}
    </DashboardContext.Provider>
}