"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "@/components/ModeToggle";
import { Command, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useSpring } from "framer-motion";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background overflow-hidden relative">
        {/* Ambient Atmosphere */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none z-0" />
        
        {/* Scroll Progress */}
        <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
            style={{ scaleX }}
        />

        <DocsSidebar />
        <SidebarInset className="bg-background/50 backdrop-blur-sm relative z-10 border-l border-border/5">
          <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border/5 bg-background/50 backdrop-blur-xl px-4 md:px-8">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4 opacity-10" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block text-[11px] font-medium uppercase tracking-wider opacity-60">
                    <BreadcrumbLink href="/docs">Registry</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Documentation</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            
            <div className="flex items-center gap-2">
               <Button variant="ghost" size="icon" className="rounded-full w-9 h-9 opacity-40 hover:opacity-100 transition-opacity">
                  <a href="https://github.com" target="_blank" rel="noreferrer">
                      <Command className="w-4 h-4" />
                  </a>
               </Button>
               <Separator orientation="vertical" className="h-4 opacity-10 mx-2" />
               <ModeToggle />
               <Button className="hidden md:flex ml-2 rounded-full h-9 px-5 bg-foreground text-background text-[11px] font-bold uppercase tracking-widest hover:bg-foreground/90 transition-all">
                  Registry <ExternalLink className="ml-2 w-3 h-3" />
               </Button>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
