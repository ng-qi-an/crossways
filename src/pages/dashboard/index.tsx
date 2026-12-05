import { useRouteLoaderData } from "react-router"
import { type dashboardLoader } from "./layout"
import { FileIcon, Folder, LinkIcon, TextIcon } from "lucide-react"

export default function DashboardHome(){
    const { user } = useRouteLoaderData<typeof dashboardLoader>("dashboard")!
    return <div className="h-full w-full px-6">
        <div className="bg-card/50 border border-dashed mt-8 rounded-2xl w-full py-10 flex flex-col items-center justify-center">
            <h2 className="font-heading text-4xl mt-4 font-medium">What should we send today?</h2>
            <p className="mt-2 text-muted-foreground">Select an option or drop something here to send.</p>
            <div className="flex mt-6 gap-2">
                <button className="flex flex-col items-center justify-center hover:bg-muted/50 rounded-lg gap-2 p-3 group">
                    <div className="rounded-full size-12 shrink-0 flex items-center justify-center bg-secondary group-hover:bg-primary group-hover:text-primary-foreground">
                        <FileIcon className="size-5"/>
                    </div>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground">File</p>
                </button>
                <button className="flex flex-col items-center justify-center hover:bg-muted/50 rounded-lg gap-2 p-3 group">
                    <div className="rounded-full size-12 shrink-0 flex items-center justify-center bg-secondary group-hover:bg-primary group-hover:text-primary-foreground">
                        <TextIcon className="size-5"/>
                    </div>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground">Text</p>
                </button>
                <button className="flex flex-col items-center justify-center hover:bg-muted/50 rounded-lg gap-2 p-3 group">
                    <div className="rounded-full size-12 shrink-0 flex items-center justify-center bg-secondary group-hover:bg-primary group-hover:text-primary-foreground">
                        <Folder className="size-5"/>
                    </div>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground">Folder</p>
                </button>
                <button className="flex flex-col items-center justify-center hover:bg-muted/50 rounded-lg gap-2 p-3 group">
                    <div className="rounded-full size-12 shrink-0 flex items-center justify-center bg-secondary group-hover:bg-primary group-hover:text-primary-foreground">
                        <LinkIcon className="size-5"/>
                    </div>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground">Link</p>
                </button>
            </div>
        </div>
    </div>
}