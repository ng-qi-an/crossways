import { useTheme } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";
import { ArrowRight, LaptopMinimal, LogOut, Moon, Sun, SunMoon } from "lucide-react";
import { useState } from "react";
import { redirect, useLoaderData } from "react-router";

export async function setupLoader() {
    const user = await window.getUser();
    if (!user) {
        return redirect("/");
    }
    const device = await window.crossways.deviceGetFromRoot();
    if (device){
        return redirect("/dashboard");
    }
    const deviceName = await window.crossways.deviceGetPhysicalName();
    return { user, deviceName };
}

export default function SetupPage(){
    const [setupStage, setSetupStage] = useState(1)
    const { theme, setTheme } = useTheme();
    const { deviceName } = useLoaderData();
    const [name, setName] = useState(deviceName || "");
    const [selectedColor, setSelectedColor] = useState("gray");
    const colors = ["gray", "red", "orange", "green", "teal", "blue", "indigo", "purple", "pink"];
    return <div className="flex flex-col items-center justify-center h-screen w-full">
        <div className="flex items-center w-full px-6 py-4 fixed top-0 left-0 gap-2">
            <h2 className="font-title font-semibold mr-auto">Crossways</h2>
            <p className=" left-1/2 -translate-x-1/2 text-sm absolute py-2 px-4 bg-card/50 rounded-full">Step 1: Creating a device</p>
            <Button variant="ghost" size="icon-sm" onClick={()=>{
                if (theme == "system"){
                    setTheme("dark");
                } else if (theme == "dark"){
                    setTheme("light");
                } else {
                    setTheme("system");
                }
            }}>
                {theme == "system" ? <SunMoon/> : theme == "dark" ? <Moon/> : <Sun/>}
            </Button>
            <Button variant="secondary" size="icon-sm">
                <LogOut/>
            </Button>
        </div>
        {setupStage == 1 ? <form className="w-full max-w-sm" onSubmit={(e)=>{
            e.preventDefault();
            if (!name.trim()) return;
            setSetupStage(2);
        }}>
            <h1 className="text-xl font-medium font-heading">Let's start with a name.</h1>
            <p className="text-muted-foreground text-sm mt-1">It can be anything you want!</p>
            <div className="flex items-center mt-4 gap-2">
                <Input placeholder={deviceName || "Windows PC"} value={name} onChange={(e)=> setName(e.target.value)} autoFocus />
                <Button size="icon" type="submit" disabled={!name} variant={name ? "default" : "secondary"}>
                    <ArrowRight/>
                </Button>
            </div>
        </form>
        : <form className="w-full max-w-sm" onSubmit={(e)=>{
            e.preventDefault();
            if (!selectedColor) return;
        }}>
            <h1 className="text-xl font-medium font-heading">Add some styles!</h1>
            <p className="text-muted-foreground text-sm mt-1">Make your device easily recognisable.</p>
            <div className="flex items-center mt-6 w-full gap-6">
                <Tooltip defaultOpen>
                    <TooltipTrigger render={
                    <div className={cn(selectedColor, `size-20 flex items-center justify-center rounded-full bg-primary text-primary-foreground`)}>
                        <LaptopMinimal className="size-8"/>
                    </div>}/>
                    <TooltipContent>
                        <p className="text-sm">Click to change icon</p>
                    </TooltipContent>
                </Tooltip>
                <div className="grid grid-cols-5 gap-3">
                    {colors.map((color)=>(
                        <div className={cn(color, `size-8 rounded-full bg-primary outline-2 outline-offset-2 ${selectedColor == color ? "bg-primary outline-primary" : "hover:bg-primary/90 outline-transparent hover:outline-border active:scale-95"}`)} onClick={()=>{
                            setSelectedColor(color);
                        }}/>
                    ))}
                </div>
            </div>
            <div className="flex items-center mt-8 justify-between">
                <Button variant="ghost" type="button" onClick={()=>{
                    setSetupStage(1);
                }}>
                    Back
                </Button>
                <Button type="submit">
                    Continue
                    <ArrowRight/>
                </Button>
            </div>
        </form>}
    </div>
}