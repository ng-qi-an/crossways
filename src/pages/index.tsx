import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function MainPage(){
    const navigate = useNavigate();
    const [authenticating, setAuthenticating] = useState(false);
    const [showCodeInput, setShowCodeInput] = useState(false);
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
            <h1 className="font-title text-4xl font-semibold">Crossways</h1>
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
            <h1 className="font-heading text-xl font-medium flex items-center gap-2">Authenticating <Spinner/> </h1>
            <p className="text-base text-muted-foreground">Continue in your browser.</p>
            <div className="mt-2 flex items-center gap-2">
                <Button variant="ghost" onClick={()=>{
                    setAuthenticating(false);
                }}>Cancel</Button>
                <Button variant="secondary" onClick={()=>{
                    setShowCodeInput(true);
                }}>Use code</Button>
            </div>
        </>}
        <Dialog open={showCodeInput} onOpenChange={setShowCodeInput}>
            <DialogContent>
                <form className="contents" onSubmit={async (e)=>{
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    if (!formData.get("code")) {
                        toast.add({
                            title: "Error",
                            description: "Please enter a code",
                            type: "error"
                        })
                        return;
                    }
                    try {
                        await window.authenticate({token: formData.get("code") as string})
                    } catch (e) {
                        if (e instanceof Error) {
                            return toast.add({
                                title: "Error",
                                description: e.message,
                                type: "error"
                            })
                        }
                        toast.add({
                            title: "Error",
                            description: "Failed to authenticate",
                            type: "error"
                        })
                    }
                }}>
                    <DialogHeader>
                        <DialogTitle>Authentication</DialogTitle>
                        <DialogDescription>Use the authorization code you've obtained after signing in on the website.</DialogDescription>
                    </DialogHeader>
                    <Input placeholder="Enter your code" name="code" />
                    <DialogFooter>
                        <Button variant="ghost" type="button" onClick={()=>{
                            setShowCodeInput(false);
                        }}>Cancel</Button>
                        <Button type="submit">Continue <ArrowRight/></Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
}