"use client";

import * as React from "react";
import { 
  Monitor, 
  Smartphone, 
  Tablet, 
  RotateCcw, 
  Code2, 
  Eye, 
  Copy,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Box,
  Layers,
  MoveRight
} from "lucide-react";
import { 
  ResizableHandle, 
  ResizablePanel, 
  ResizablePanelGroup 
} from "@/components/ui/resizable";
import type { GroupImperativeHandle } from "react-resizable-panels";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { motion, AnimatePresence } from "framer-motion";

interface ComponentStudioProps {
  children: React.ReactNode;
  code?: string;
  name?: string;
}

export function ComponentStudio({ children, code, name }: ComponentStudioProps) {
  const [width, setWidth] = React.useState<number>(100);
  const [pixelWidth, setPixelWidth] = React.useState<number>(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const panelGroupRef = React.useRef<GroupImperativeHandle>(null);
  const [isResizing, setIsResizing] = React.useState(false);

  React.useEffect(() => {
    if (containerRef.current) {
        const obs = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setPixelWidth(Math.round(entry.contentRect.width));
            }
        });
        obs.observe(containerRef.current);
        return () => obs.disconnect();
    }
  }, []);

  const handleSetLayout = (targetWidth: number) => {
    setWidth(targetWidth);
    if (panelGroupRef.current) {
        panelGroupRef.current.setLayout({ "main": targetWidth, "spacer": 100 - targetWidth });
    }
  };

  return (
    <div className="group/studio relative my-16 space-y-6">
      {/* Studio Header: Floating Toolbar */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <div className="relative">
             <div className="w-2.5 h-2.5 rounded-full bg-primary-vibrant" />
             <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-primary-vibrant animate-ping opacity-40" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/40">{name || "Studio Preview"}</span>
        </div>
        
        <div className="flex items-center gap-2 p-1.5 bg-muted/20 border border-border/5 rounded-2xl backdrop-blur-xl shadow-inner">
            {[
                { icon: Smartphone, val: 35, label: "Mobile" },
                { icon: Tablet, val: 70, label: "Tablet" },
                { icon: Monitor, val: 100, label: "Desktop" }
            ].map((p) => (
                <button 
                    key={p.val}
                    onClick={() => handleSetLayout(p.val)} 
                    className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-300",
                        width === p.val 
                            ? "bg-background text-primary shadow-sm scale-100" 
                            : "text-muted-foreground/40 hover:text-primary hover:bg-background/40 hover:scale-105"
                    )}
                >
                    <p.icon className="w-3.5 h-3.5" />
                    <span className={cn("text-[9px] font-black uppercase tracking-widest", width !== p.val && "hidden")}>{p.label}</span>
                </button>
            ))}
            <div className="w-px h-4 bg-border/20 mx-1" />
            <button 
                onClick={() => handleSetLayout(100)}
                className="p-2 rounded-xl hover:bg-background/40 transition-all text-muted-foreground/40 hover:text-primary active:rotate-180 duration-500"
            >
                <RotateCcw className="w-3.5 h-3.5" />
            </button>
        </div>
      </div>

      <Tabs defaultValue="preview" className="w-full">
        <div className="relative rounded-[2.5rem] border border-border/10 bg-muted/10 overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
            {/* Resolution Badge */}
            <AnimatePresence>
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-6 left-1/2 -translate-x-1/2 z-30"
                >
                    <div className={cn(
                        "text-[10px] font-mono font-black py-1.5 px-4 rounded-full bg-background/90 backdrop-blur-xl border border-border/20 shadow-2xl transition-all duration-300",
                        isResizing ? "text-primary scale-110 border-primary/40 shadow-primary/20" : "text-muted-foreground opacity-60"
                    )}>
                        {pixelWidth} <span className="opacity-30 ml-1">PIXELS</span>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Right Side Actions */}
            <div className="absolute top-6 right-8 z-30 flex items-center gap-3">
                <TabsList className="bg-background/80 backdrop-blur-xl border border-border/10 rounded-2xl h-11 p-1">
                    <TabsTrigger value="preview" className="rounded-xl px-5 h-9 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-[10px] font-black uppercase tracking-widest transition-all">
                        Live
                    </TabsTrigger>
                    <TabsTrigger value="code" className="rounded-xl px-5 h-9 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-[10px] font-black uppercase tracking-widest transition-all">
                        Code
                    </TabsTrigger>
                </TabsList>
            </div>

            <TabsContent value="preview" className="mt-0 outline-none">
                 <div className="min-h-[500px] w-full flex relative bg-zinc-950">
                        {/* High Contrast Background Layer */}
                        <div className="absolute inset-0 bg-dot-pattern opacity-[0.03] scale-110 pointer-events-none" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80 pointer-events-none" />

                        {/* @ts-ignore */}
                        <ResizablePanelGroup 
                            orientation="horizontal" 
                            className="w-full relative z-10"
                            groupRef={panelGroupRef}
                            onLayoutChange={() => setIsResizing(true)}
                            onLayoutChanged={() => setIsResizing(false)}
                        >
                            <ResizablePanel 
                                id="main"
                                defaultSize={100} 
                                minSize={25}
                                className="relative py-12 px-8 flex items-center justify-center"
                            >
                                <motion.div 
                                    layout
                                    ref={containerRef}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    className={cn(
                                        "relative h-full w-full flex items-center justify-center transition-all duration-500",
                                        width < 100 && "bg-hardware-frame rounded-[3rem] p-1 border-4 border-white/5 shadow-inner"
                                    )}
                                >
                                    {width < 100 && (
                                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/40 rounded-full blur-[2px] opacity-40 z-20" />
                                    )}
                                    
                                    <div className="relative z-10 w-full flex justify-center drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
                                        {children}
                                    </div>
                                </motion.div>
                            </ResizablePanel>
                            
                            <ResizableHandle className="w-1 bg-transparent hover:bg-primary/20 transition-all relative group">
                                <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-4 h-14 rounded-full border border-border/20 bg-background/90 backdrop-blur-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:border-primary/40 transition-all cursor-ew-resize">
                                     <GripVertical className="w-3 h-3 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                </div>
                                <div className="absolute inset-y-0 -left-[1px] w-[2px] bg-primary/0 group-hover:bg-primary/40 blur-[2px] transition-all" />
                            </ResizableHandle>
                            
                            <ResizablePanel id="spacer" defaultSize={0}>
                                <div className="h-full bg-zinc-950/40 w-full border-l border-white/5" />
                            </ResizablePanel>
                        </ResizablePanelGroup>
                 </div>
            </TabsContent>

            <TabsContent value="code" className="mt-0 outline-none">
                 <div className="h-[500px] w-full bg-[#050505] p-10 relative overflow-hidden group/code">
                    <div className="absolute top-6 right-8 flex gap-2">
                         <Button variant="ghost" size="icon" className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-primary/10 hover:text-primary text-white/20 transition-all">
                            <Copy className="w-4 h-4" />
                         </Button>
                    </div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/20" />
                    <pre className="text-sm font-mono text-primary/80 leading-relaxed overflow-auto h-full pr-8 scrollbar-hide py-2">
                        <code>{code || "// No preview code available."}</code>
                    </pre>
                 </div>
            </TabsContent>
        </div>
      </Tabs>
      
      {/* Studio Meta Footer */}
      <div className="flex items-center justify-between px-8 py-4 rounded-3xl border border-border/5 bg-muted/10 backdrop-blur-sm">
         <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <Box className="w-3 h-3 text-primary opacity-40" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-20">Hardware Accelerated</span>
             </div>
             <div className="flex items-center gap-2">
                <Layers className="w-3 h-3 text-primary opacity-40" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-20">Blueprint v0.1</span>
             </div>
         </div>
         <div className="flex items-center gap-3">
             <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-[9px] font-black uppercase text-emerald-500/80 tracking-tighter">Verified Primitive</span>
             </div>
             <Button variant="ghost" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest text-primary/60 hover:text-primary hover:bg-primary/5 transition-all">
                Registry Link <MoveRight className="ml-2 w-3.5 h-3.5" />
             </Button>
         </div>
      </div>
    </div>
  );
}
