import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { Outlet, redirect, useLoaderData, useNavigate } from "react-router";

export async function dashboardLoader() {
    const user = await window.getUser();
    if (!user) {
        return redirect("/");
    }
    const device = await window.crossways.deviceGetFromRoot();
    if (!device){
        return redirect("/setup");
    }
    return { user };
}

export default function DashboardLayout(){
    const { user } = useLoaderData<typeof dashboardLoader>();
    const navigate = useNavigate();
    return <div>
        {user.name}
        Dashboard bruh
        <Outlet/>
        <Button onClick={async ()=>{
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
        }}>Sign out</Button>
    </div>
}