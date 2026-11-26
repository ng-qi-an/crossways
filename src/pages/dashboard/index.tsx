import { useRouteLoaderData } from "react-router"
import { type dashboardLoader } from "./layout"

export default function DashboardHome(){
    const { user } = useRouteLoaderData<typeof dashboardLoader>("dashboard")!
    return <h1>{user.name}, welcome home!</h1>
}