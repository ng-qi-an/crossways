import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function MainPage(){
    const navigate = useNavigate();
    const [authenticating, setAuthenticating] = useState(false);
    useEffect(() => {
        const unsubscribeAuthenticated = window.onAuthenticated((user) => {
            console.log("Authenticated user:", user);
            toast.add({
                title: "Authenticated",
                description: `Welcome, ${user.name}!`,
                type: "success"
            })
            navigate("/dashboard", {
                replace: true
            })
        });
        const unsubscribeAuthError = window.onAuthError((ctx) => {
            toast.add({
                title: "Authentication Error",
                description: ctx.error.message,
                type: "error"
            })
            setAuthenticating(false);
        });

        return () => {
            unsubscribeAuthenticated();
            unsubscribeAuthError();
        };
    }, []);
    return <div className="flex flex-col items-center justify-center h-screen gap-2">
        {!authenticating ? <>
            <h1 className="font-heading text-4xl font-semibold">Crossways</h1>
            <p>Seamless file transfers</p>
            <div className="flex gap-2 w-full flex-col max-w-xs mt-2">
                <Button className='w-full' onClick={()=>{
                    setAuthenticating(true);
                    window.requestAuth();
                }}>Sign in</Button>
                <Button variant="secondary" className='w-full' onClick={()=>{
                    setAuthenticating(true);
                    window.requestAuth();
                }}>Sign up</Button>
            </div>
        </>
        : <>
            <h1 className="font-heading text-2xl font-medium flex items-center gap-2">Authenticating <Spinner/> </h1>
            <p className="text-base text-muted-foreground">Continue in your browser.</p>
            <div className="mt-2 flex items-center gap-2">
            <Button variant="secondary" onClick={()=>{
                setAuthenticating(false);
            }}>Cancel</Button>
            <Button variant="ghost">Use code</Button>
            </div>
        </>}
    </div>
}