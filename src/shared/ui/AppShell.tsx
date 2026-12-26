import { AppHeader } from "./AppHeader";
import type { ReactNode } from "react";


export function AppShell({ children }: { children: ReactNode }){
    return (
       <div className="flex min-h-dvh flex-col">
         <AppHeader/>
         <main className="flex-1 px-6 py-4">{ children }</main>
       </div>
    )
}