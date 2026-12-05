import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useEffect, useState } from "react";
import { Outlet, redirect, useLoaderData, useNavigate } from "react-router";
import DashboardProvider from "./dashboard-provider";
import DashboardSidebar from "@/components/DashboardSidebar";

export async function dashboardLoader() {
    const user = await window.getUser();
    if (!user) {
        return redirect("/");
    }
    try {
        const device = await window.crossways.deviceGetFromRoot();
        if (!device){
            return redirect("/setup");
        }
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error occurred while fetching device:", error.message);
        } else {
            console.error("An unknown error occurred while fetching device:", error);
        }
        throw error;
    }
    return { user };
}

export default function DashboardLayout(){
    const { user } = useLoaderData<typeof dashboardLoader>();
    const navigate = useNavigate();
    return <DashboardProvider>
        <div className="flex h-screen pr-16">
            <DashboardSidebar/>
            <Outlet/>
            {/* <Button onClick={async ()=>{
                console.log("Signing out")
                await window.signOut()
                toast.add({
                    title: "Signed out",
                    description: "You have been signed out.",
                    type: "success"
                })
                navigate("/", {
                    replace: true
                })
            }}>Sign out</Button> */}
        </div>
    </DashboardProvider>
}