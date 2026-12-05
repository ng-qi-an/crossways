import { HomeIcon, RotateCcwClock, SettingsIcon } from "lucide-react"
import { Button } from "./ui/button"
import { useLocation, useNavigate } from "react-router"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function DashboardSidebar(){
    const links = [
        {
            name: "Home",
            icon: HomeIcon,
            href: "/dashboard"
        }, 
        {
            name: "History",
            icon: RotateCcwClock,
            href: "/dashboard/history"
        }, 
        {
            name: "Settings",
            icon: SettingsIcon,
            href: "/dashboard/settings"
        }
    ]
    const location = useLocation();
    const navigate = useNavigate();
    return <div className="flex flex-col justify-center h-full pl-2">
        <div className="flex flex-col gap-2 p-2 bg-card border rounded-full justify-center">
            {links.map((link)=>{
                return <Tooltip>
                    <TooltipTrigger render={
                        <Button key={link.name} variant={location.pathname == link.href ? "default" : "ghost"} size="icon-lg" onClick={()=>{
                            navigate(link.href);
                        }}>
                            <link.icon/>
                        </Button>}
                    />
                    <TooltipContent side="right">
                        <p>{link.name}</p>
                    </TooltipContent>
                </Tooltip>
            })}
        </div>
    </div>
}