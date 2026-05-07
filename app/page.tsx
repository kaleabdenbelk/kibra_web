"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { HeroAnimation } from "@/components/HeroAnimation";
import { motion } from "framer-motion";
import { Terminal, Box, Cpu, Zap, Share2, Component } from "lucide-react";

const Features = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Instant Setup",
    desc: "npx kibra init bootstraps your Expo app with NativeWind, Navigation, and stable TypeScript configs in seconds.",
  },
  {
    icon: <Box className="w-5 h-5" />,
    title: "Registry-Based",
    desc: "Don't bloat your project. Install only the primitives and screens you need through or registry-driven CLI.",
  },
  {
    icon: <Share2 className="w-5 h-5" />,
    title: "Composable Logic",
    desc: "Beyond just UI—install hooks, auth flows, and complex data patterns that just work together.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-xl font-bold tracking-tighter">KIBRA</div>
        <div className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
          <a href="#" className="hover:opacity-100 transition-opacity">Registry</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Docs</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Showcase</a>
        </div>
        <Button variant="outline" className="rounded-full px-6 border-white/20 hover:bg-white/10 hidden md:flex">
          Get Started
        </Button>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-8 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            <div className="flex-1 text-center lg:text-left space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    v0.1.0 Alpha — Registry Now Live
                </div>
                
                <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] tracking-tight">
                    Simply <br/>
                    <span className="opacity-30 italic font-light">Engineered for</span> <br/>
                    Creativity.
                </h1>
                
                <p className="text-xl text-foreground/60 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                    Kibra is a modular React Native ecosystem designed to remove the friction of mobile development. Stop configuring, start building.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Button size="lg" className="rounded-full px-10 h-14 text-md font-bold">
                  View Components
                </Button>
                <div className="flex items-center gap-3 px-6 h-14 rounded-full bg-black/5 font-mono text-sm border border-black/5">
                  <Terminal className="w-4 h-4 opacity-40" />
                  <span className="opacity-80">npx kibra init</span>
                </div>
              </motion.div>
            </div>

            <div className="flex-1 w-full max-w-md lg:max-w-none">
              <HeroAnimation />
            </div>

          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 px-8 bg-black/5">
          <div className="max-w-7xl mx-auto">
            <div className="h-[1px] w-full bg-black/10 mb-16" />
            <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
              {Features.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="space-y-6"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center text-primary">
                    {f.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight">{f.title}</h3>
                    <p className="text-foreground/50 leading-relaxed text-sm">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-40 px-8 text-center bg-background">
            <div className="max-w-3xl mx-auto space-y-12">
                <h2 className="font-serif text-5xl md:text-7xl tracking-tighter leading-tight">
                    Ready to <span className="italic opacity-40 font-light">actually</span> build?
                </h2>
                <div className="flex flex-col items-center gap-6">
                    <Button size="lg" className="rounded-full px-12 h-16 text-lg font-bold">
                        Start Your First Project
                    </Button>
                    <p className="text-sm opacity-40 font-mono tracking-widest uppercase">
                        Requires Expo v53+ & Node 18+
                    </p>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 uppercase tracking-widest text-[10px] font-bold">
          <div>© 2026 KIBRA ECOSYSTEM</div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">Discord</a>
          </div>
          <div>MIT LICENSE</div>
        </div>
      </footer>
    </div>
  );
}
