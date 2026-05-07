"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Terminal, 
  Component, 
  Layout, 
  BookOpen, 
  Search,
  Command,
  ChevronRight,
  Sparkles,
  Layers,
  Box,
  FileCode
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { motion } from "framer-motion";

const data = {
  navMain: [
    {
      title: "Getting Started",
      url: "/docs",
      icon: BookOpen,
      items: [
        { title: "Introduction", url: "/docs", icon: FileCode },
        { title: "Installation", url: "/docs/installation", icon: Terminal },
        { title: "CLI Reference", url: "/docs/cli", icon: Command },
      ],
    },
    {
      title: "Architecture",
      url: "#",
      icon: Layers,
      items: [
        { title: "Registry Flow", url: "/docs/registry", icon: Box },
        { title: "Theming", url: "/docs/theming", icon: Sparkles },
        { title: "Customization", url: "/docs/customization", icon: Layout },
      ],
    },
    {
      title: "Components",
      url: "#",
      icon: Component,
      items: [
        { title: "Button", url: "/docs/components/button", icon: Sparkles },
        { title: "Studio Preview", url: "/docs/components/studio", icon: Layout },
        { title: "Cards", url: "/docs/components/cards", icon: Box },
      ],
    },
  ],
};

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="floating" collapsible="icon" className="border-none bg-transparent">
      <SidebarHeader className="h-16 border-b border-border/10 flex items-center px-6 bg-background">
         <Link href="/" className="flex items-center gap-2 group">
            <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12 outline outline-primary/20 outline-offset-2">
                <span className="text-primary-foreground font-black text-[10px]">K</span>
            </div>
            <div className="text-sm font-bold tracking-tighter group-data-[collapsible=icon]:hidden">KIBRA DOCS</div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-4 py-8 bg-background">
        {/* Search Mockup */}
        <div className="mb-8 group-data-[collapsible=icon]:hidden px-2">
          <div className="relative group/search">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 group-focus-within/search:text-primary transition-colors" />
            <Input 
                placeholder="Search index..." 
                className="pl-8 h-10 bg-muted/20 border-border/10 text-xs focus-visible:ring-primary/20 rounded-2xl group-hover/search:bg-muted/40 transition-all font-medium"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-20">
                <kbd className="text-[10px] font-mono tracking-tighter">⌘K</kbd>
            </div>
          </div>
        </div>

        {data.navMain.map((group) => (
          <SidebarGroup key={group.title} className="mb-4">
            <SidebarGroupLabel className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground/30 px-3 flex items-center gap-2">
              <group.icon className="w-3 h-3 opacity-20" />
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-2">
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                          asChild 
                          isActive={isActive}
                          className={cn(
                              "relative rounded-xl transition-all duration-300 h-10 px-3",
                              isActive ? "text-primary font-black" : "text-foreground/40 hover:text-foreground/80"
                          )}
                      >
                        <Link href={item.url} className="flex items-center gap-3">
                          {isActive && (
                            <motion.div 
                              layoutId="active-pill"
                              className="absolute inset-0 bg-primary/5 border border-primary/20 rounded-xl -z-10"
                              transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
                            />
                          )}
                          <div className={cn(
                            "w-1.5 h-1.5 rounded-full transition-all shrink-0",
                            isActive ? "bg-primary-vibrant scale-125 shadow-[0_0_8px_rgba(var(--primary),0.5)]" : "bg-muted-foreground/20"
                          )} />
                          <span className="text-[13px] tracking-tight">{item.title}</span>
                          {isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-40 animate-in fade-in slide-in-from-left-2" />}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <div className="mt-auto p-6 bg-background group-data-[collapsible=icon]:hidden">
         <div className="bg-primary/5 rounded-[2rem] p-5 border border-primary/10 relative overflow-hidden group/star shadow-inner">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/10 blur-2xl rounded-full" />
            <Sparkles className="absolute -right-2 -top-2 w-12 h-12 text-primary/10 transition-transform group-hover/star:rotate-12 duration-500" />
            <h4 className="text-[11px] font-black text-primary mb-1 uppercase tracking-[0.1em]">Registry Plus</h4>
            <p className="text-[10px] text-foreground/40 leading-relaxed mb-4 font-light">Direct CLI access to 100+ premium abstractions.</p>
            <Button className="w-full h-9 bg-primary text-primary-foreground rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.03] active:scale-95 transition-all">
                Upgrade Now
            </Button>
         </div>
      </div>

      <SidebarRail />
    </Sidebar>
  );
}
