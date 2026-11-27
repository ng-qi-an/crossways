import { createRoot } from 'react-dom/client'
import './index.css'
import { createHashRouter, redirect, RouterProvider } from "react-router";
import MainPage from './pages';
import { ThemeProvider } from './components/providers/theme-provider';
import DashboardHome from './pages/dashboard';
import DashboardLayout, { dashboardLoader } from './pages/dashboard/layout';
import { Toaster } from './components/ui/toast';
import SetupPage, { setupLoader } from './pages/setup/page';
import { TooltipProvider } from './components/ui/tooltip';
const router = createHashRouter([
  {
    path: "/",
    element: <MainPage/>,
    loader: async()=>{
      const user = await window.getUser();
      if (user){
        return redirect("/dashboard");
      }
    }
  },
  {
    path: "/setup",
    Component: SetupPage,
    loader: setupLoader
  },
  {
    id: "dashboard",
    path: "/dashboard",
    Component: DashboardLayout,
    loader: dashboardLoader,
    children: [
      {index: true, Component: DashboardHome},
      {path: "devices", Component: DashboardHome}
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system" storageKey="crossways-theme">
    <TooltipProvider>
      <RouterProvider router={router}/>
      <Toaster/>
    </TooltipProvider>
  </ThemeProvider>
)
