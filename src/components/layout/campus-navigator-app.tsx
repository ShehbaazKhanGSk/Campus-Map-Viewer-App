"use client";

import React, { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Compass, Map, Search, Settings, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/views/map-view";
import { SearchView } from "@/components/views/search-view";
import { SettingsView } from "@/components/views/settings-view";

type View = "map" | "search" | "settings";

export function CampusNavigatorApp() {
  const [activeView, setActiveView] = useState<View>("map");

  const renderView = () => {
    switch (activeView) {
      case "map":
        return <MapView />;
      case "search":
        return <SearchView />;
      case "settings":
        return <SettingsView />;
      default:
        return <MapView />;
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="text-lg font-headline font-bold">
              Campus Navigator
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("map")}
                isActive={activeView === "map"}
                tooltip="Map"
              >
                <Map />
                Map
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("search")}
                isActive={activeView === "search"}
                tooltip="Search"
              >
                <Search />
                Search
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView("settings")}
                isActive={activeView === "settings"}
                tooltip="Settings"
              >
                <Settings />
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="p-2">
            <a
              href="https://github.com/FirebaseExtended/ai-apps"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Github className="h-4 w-4" />
                <span>View Source</span>
              </Button>
            </a>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <h1 className="font-headline text-xl font-semibold capitalize md:text-2xl">
            {activeView}
          </h1>
        </header>
        <main className="flex-1 p-4 sm:p-6">{renderView()}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
