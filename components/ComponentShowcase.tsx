"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const registryItems = [
  {
    category: "Controls",
    name: "Segmented Control",
    description: "iOS-native style with smooth sliding physics.",
    preview: (
      <div className="flex bg-muted p-1 rounded-xl w-full max-w-[180px]">
        <div className="flex-1 text-[10px] font-bold text-center py-2 bg-card text-foreground rounded-lg shadow-sm border border-border/50">Today</div>
        <div className="flex-1 text-[10px] font-bold text-center py-2 opacity-30 text-foreground">Week</div>
        <div className="flex-1 text-[10px] font-bold text-center py-2 opacity-30 text-foreground">Month</div>
      </div>
    )
  },
  {
    category: "Feedback",
    name: "Glass Toast",
    description: "Hardware-accelerated blur for notification stacks.",
    preview: (
      <div className="w-full max-w-[180px] bg-card/60 backdrop-blur-md border border-border p-3 rounded-2xl shadow-lg flex items-center gap-3">
        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-primary-foreground rounded-full" />
        </div>
        <div className="space-y-1.5 flex-1">
            <div className="h-2 w-1/2 bg-foreground/20 rounded-full" />
            <div className="h-1.5 w-3/4 bg-foreground/10 rounded-full" />
        </div>
      </div>
    )
  },
  {
    category: "Layout",
    name: "Adaptive Card",
    description: "Optimized for high-density information displays.",
    preview: (
      <div className="w-full bg-card border border-border rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <div className="w-4 h-4 bg-primary/20 rounded-lg" />
            </div>
            <div className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[8px] font-bold uppercase tracking-wider">Active</div>
        </div>
        <div className="space-y-2">
            <div className="h-2.5 w-2/3 bg-foreground/20 rounded-full" />
            <div className="h-2 w-full bg-foreground/10 rounded-full" />
        </div>
      </div>
    )
  },
  {
    category: "Auth",
    name: "OTP Input",
    description: "Fully accessible one-time password primitive.",
    preview: (
      <div className="flex gap-2">
        {[1,2,3,4].map(i => (
            <div key={i} className="w-10 h-12 border border-border rounded-xl bg-muted/50 flex items-center justify-center">
                {i === 1 && <div className="w-0.5 h-4 bg-primary animate-pulse" />}
            </div>
        ))}
      </div>
    )
  }
];

export function ComponentShowcase() {
  return (
    <section className="py-40 px-8">
      <div className="max-w-7xl mx-auto space-y-24">
        
        <div className="max-w-2xl space-y-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">The Component Registry</div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.9] tracking-tight">
                High-fidelity primitives, <br/>
                <span className="italic font-light opacity-20">Pre-wired for production.</span>
            </h2>
            <p className="text-xl text-foreground/40 font-light max-w-lg leading-relaxed">
                Kibra components follow a rigorous design language, ensuring your app feels premium from day one. Support for Dark Mode is built into every pixel.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {registryItems.map((item, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group"
                >
                    <div className="aspect-[4/5] w-full bg-muted/30 border border-border rounded-[40px] p-8 flex flex-col justify-between transition-all duration-500 hover:bg-muted/50 hover:border-primary/20">
                        <div className="flex-1 flex items-center justify-center">
                            <motion.div
                                whileHover={{ scale: 1.05, y: -10 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            >
                                {item.preview}
                            </motion.div>
                        </div>
                        
                        <div className="space-y-5">
                            <div className="space-y-1.5">
                                <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">{item.category}</div>
                                <h4 className="text-2xl font-bold tracking-tight">{item.name}</h4>
                            </div>
                            <p className="text-xs text-foreground/40 leading-relaxed min-h-[32px]">
                                {item.description}
                            </p>
                            <div className="h-[1px] w-full bg-border" />
                            <div className="flex justify-between items-center text-[10px] font-mono text-foreground/30">
                                <span>kibra add {item.name.toLowerCase().replace(" ", "-")}</span>
                                <div className="w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary transition-all shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>

        <div className="pt-20">
            <div className="w-full h-96 bg-muted/20 border border-border rounded-[60px] flex items-center justify-center relative overflow-hidden group transition-all duration-1000 hover:border-primary/30">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="text-center space-y-8 z-10 px-8">
                    <div className="mx-auto w-16 h-1 bg-primary/20 rounded-full" />
                    <div className="space-y-4">
                        <p className="text-[11px] font-mono text-primary/60 tracking-widest uppercase">Ecosystem Expansion</p>
                        <h3 className="font-serif text-4xl md:text-5xl italic opacity-80 leading-tight">Explore 50+ more <br/> production-ready primitives</h3>
                    </div>
                    <Button size="lg" variant="outline" className="rounded-full px-12 h-14 border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                        Browse Documentation
                    </Button>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
}
