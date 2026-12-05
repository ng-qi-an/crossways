import DynamicIcon, { DynamicIconName } from "@/components/DynamicIcon";
import { useTheme } from "@/components/providers/theme-provider";
import SearchIconGrid from "@/components/SearchIconGrid";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";
import { ArrowRight, LogOut, Moon, Sun, SunMoon } from "lucide-react";
import { useState } from "react";
import { redirect, useLoaderData, useNavigate } from "react-router";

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
    const [icon, setIcon] = useState<DynamicIconName>("laptop-minimal");
    const [searchedIcon, setSearchedIcon] = useState<string>("");
    const [name, setName] = useState(deviceName || "");
    const [selectedColour, setSelectedColour] = useState("grey");
    const [submitting, setSubmitting] = useState(false);
    const colours = ["grey", "red", "orange", "green", "teal", "blue", "indigo", "purple", "pink"];
    const navigate = useNavigate();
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
        : setupStage == 2 ? <form className="w-full max-w-sm" onSubmit={(e)=>{
            e.preventDefault();
            if (!selectedColour) return;
            setSetupStage(4);
        }}>
            <h1 className="text-xl font-medium font-heading">Add some styles to <span className="py-1 px-2 bg-muted/20 font-semibold rounded-full">{name}</span>!</h1>
            <p className="text-muted-foreground text-sm mt-1">Make your device easily recognisable.</p>
            <div className="flex items-center mt-6 w-full gap-6">
                <Tooltip defaultOpen>
                    <Popover>
                        <PopoverTrigger nativeButton={false} render={
                            <TooltipTrigger render={
                            <div className={cn(selectedColour, `size-20 flex items-center justify-center rounded-full bg-primary text-primary-foreground`)}>
                                <DynamicIcon name={icon} className="size-8"/>
                            </div>}/>}/>
                        <PopoverContent>
                            <Input placeholder="Search icon..." value={searchedIcon} onChange={(e)=> setSearchedIcon(e.target.value)} autoFocus />
                            <ScrollArea className="h-[200px]">
                                <SearchIconGrid query={searchedIcon} selectedIcon={icon} onSelect={(name)=>{
                                    setIcon(name);
                                }}/>
                            </ScrollArea>
                        </PopoverContent>
                    </Popover>
                    <TooltipContent>
                        <p className="text-sm">Click to change icon</p>
                    </TooltipContent>
                </Tooltip>
                <div className="grid grid-cols-5 gap-3">
                    {colours.map((colour)=>(
                        <div key={colour} className={cn(colour, `size-8 rounded-full bg-primary outline-2 outline-offset-2 ${selectedColour == colour ? "bg-primary outline-primary" : "hover:bg-primary/90 outline-transparent hover:outline-border active:scale-95"}`)} onClick={()=>{
                            setSelectedColour(colour);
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
        </form> 
        : setupStage == 4 && <div className="w-full max-w-sm">
            <h1 className="text-xl font-medium font-heading">Setup summary.</h1>
            <p className="text-muted-foreground text-sm mt-1">Check if the settings below are correct</p>
            <FieldGroup className="mt-6">
                <div className="flex items-center gap-3">
                    <div className={cn(selectedColour, `size-16 shrink-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground`)}>
                        <DynamicIcon name={icon} className="size-6"/>
                    </div>
                    <Field>
                        <FieldLabel>Device name</FieldLabel>
                        <Input value={name} readOnly className="pointer-events-none"/>
                    </Field>
                </div>
            </FieldGroup>
            <div className="flex items-center mt-8 justify-between">
                <Button variant="ghost" onClick={()=>{
                    setSetupStage(2);
                }}>
                    Back
                </Button>
                <Button disabled={submitting} onClick={async()=>{
                    setSubmitting(true);
                    try {
                        const device = await window.crossways.deviceCreate({
                            name,
                            icon,
                            colour: selectedColour
                        })
                        toast.add({
                            title: "Device created",
                            description: "Your device has been created successfully.",
                            type: "success"
                        })
                        console.log("Device created:", device)
                        await window.crossways.deviceRegistered();
                        navigate("/dashboard", {
                            replace: true
                        });
                    } catch (error) {
                        console.error("Error creating device:", error)
                        toast.add({
                            title: "Error creating device",
                            description: error instanceof Error ? error.message : "There was an error creating your device. Please try again.",
                            type: "error"
                        })
                        setSubmitting(false);
                    }
                }}>
                    Let's begin!
                    <ArrowRight/>
                </Button>
            </div>
        </div>}
    </div>
}