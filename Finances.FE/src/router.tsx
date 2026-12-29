import {
    createRootRoute,
    createRoute,
    createRouter, Outlet
} from '@tanstack/react-router'
import Navbar from "@/components/Navbar.tsx";
import Home from "@/components/Home.tsx";
import Settings from "@/components/Settings.tsx";
import {Toaster} from "@/components/ui/toast.tsx";
import {TooltipProvider} from "@/components/ui/tooltip.tsx";
import Finances from "@/components/Finances.tsx";
import {NotFound} from "@/components/NotFound";
import UserProfile from "@/components/UserProfile.tsx";

function RootLayout() {
    return (
        <TooltipProvider>
            <Navbar />
            <Outlet />
            <Toaster />
        </TooltipProvider>
    )
}

const rootRoute = createRootRoute({component: RootLayout});

const homeRoute = createRoute(
    {
        getParentRoute: () =>
            rootRoute, path: '/', component: Home
    }
)

const settingsRoute = createRoute(
    {
        getParentRoute: () =>
            rootRoute, path: '/settings', component: Settings
    }
)

const profileRoute = createRoute(
    {
        getParentRoute: () =>
            rootRoute, path: '/profile', component: UserProfile
    }
)

const financeRoute = createRoute(
    {
        getParentRoute: () => 
            rootRoute, path: '/finances', component: Finances
    }
)

const routeTree = rootRoute.addChildren(
    [homeRoute, settingsRoute, financeRoute, profileRoute]
);
export const router = createRouter({routeTree, defaultNotFoundComponent: NotFound})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}