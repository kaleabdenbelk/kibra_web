"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { HeroAnimation } from "@/components/HeroAnimation";
import { ComponentShowcase } from "@/components/ComponentShowcase";
import { ModeToggle } from "@/components/ModeToggle";
import { motion } from "framer-motion";
import { Terminal, Box, Cpu, Zap, Share2, Component } from "lucide-react";

const Features = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Instant Setup",
    desc: "npx kibra init bootstraps your Expo app with NativeWind and Navigation in seconds.",
  },
  {
    icon: <Box className="w-5 h-5" />,
    title: "Registry-Based",
    desc: "Install only the primitives and screens you need through high-velocity registry commands.",
  },
  {
    icon: <Share2 className="w-5 h-5" />,
    title: "Composable Logic",
    desc: "Install hooks, auth flows, and complex data patterns that just work together.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 transition-colors duration-500 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] px-8 py-6 flex justify-between items-center backdrop-blur-md border-b border-border/10 bg-background/50">
        <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
                <span className="text-primary-foreground font-black text-sm">K</span>
            </div>
            <div className="text-xl font-bold tracking-tighter">KIBRA</div>
        </div>
        
        <div className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em] opacity-60">
          <a href="#" className="hover:text-primary transition-colors">Registry</a>
          <a href="#" className="hover:text-primary transition-colors">Docs</a>
          <a href="#" className="hover:text-primary transition-colors">Showcase</a>
        </div>

        <div className="flex items-center gap-4">
            <ModeToggle />
            <Button className="rounded-full px-6 bg-foreground text-background hover:bg-foreground/90 font-bold hidden md:flex">
              Sign In
            </Button>
        </div>
      </nav>

      <main>
        {/* Hero Section - Viewport Height Optimized */}
        <section className="min-h-screen relative flex items-center pt-20 pb-12 px-8">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-12 lg:gap-20">
            
            <div className="text-center lg:text-left space-y-8 py-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    v0.1.0 Alpha — Registry Now Live
                </div> */}
                
                <h1 className="font-serif text-5xl md:text-7xl xl:text-8xl leading-[0.9] tracking-tight">
                    Simply <br/>
                    <span className="opacity-20 italic font-light">Engineered for</span> <br/>
                    Creativity.
                </h1>
                
                <p className="text-lg md:text-xl text-foreground/40 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                    Kibra is the modular React Native ecosystem designed for performance. Stop configuring, start building beautiful apps.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Button size="lg" className="rounded-full px-10 h-14 text-md font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Explore Registry
                </Button>
                <div className="flex items-center gap-4 px-6 h-14 rounded-full bg-muted font-mono text-sm border border-border group cursor-pointer hover:border-primary/30 transition-all">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="opacity-60">npx kibra init</span>
                </div>
              </motion.div>
            </div>

            <div className="w-full flex justify-center lg:justify-end items-center max-h-[70vh]">
              <HeroAnimation />
            </div>

          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20 hidden md:flex">
             <div className="w-px h-12 bg-gradient-to-b from-foreground to-transparent" />
          </div>
        </section>

        {/* Component Showcase Section */}
        <ComponentShowcase />

        {/* Features Section */}
        <section className="py-32 px-8 bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 lg:gap-24">
              {Features.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="space-y-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-center text-primary">
                    {f.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight">{f.title}</h3>
                    <p className="text-foreground/40 leading-relaxed text-sm font-light">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-48 px-8 text-center bg-background relative overflow-hidden">
            <div className="max-w-4xl mx-auto space-y-12">
                <h2 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1]">
                    Ready to build <br/>
                    <span className="italic opacity-20 font-light">the future</span> of mobile?
                </h2>
                <div className="flex flex-col items-center gap-8">
                    <Button size="lg" className="rounded-full px-16 h-16 text-lg font-bold bg-primary text-primary-foreground hover:scale-105 transition-transform shadow-xl shadow-primary/20">
                        Bootstrap Now
                    </Button>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-16 px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-foreground rounded-lg flex items-center justify-center">
                    <span className="text-background font-black text-[10px]">K</span>
                </div>
                <div className="text-md font-bold tracking-tighter">KIBRA</div>
            </div>
            <div className="opacity-20 text-[10px] font-mono uppercase tracking-widest text-center">
                © 2026 Kibra Ecosystem • Built for the Registry Era
            </div>
        </div>
      </footer>
    </div>
  );
}
