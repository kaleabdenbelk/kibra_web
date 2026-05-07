"use client";

import React from "react";
import { motion } from "framer-motion";
import IosFrame from "./IosFrame";

const blocks = [
  { id: "toast", name: "Toast Primitive", delay: 0.5, y: -200 },
  { id: "modal", name: "Bottom Sheet", delay: 1.2, y: -300 },
  { id: "button", name: "NativeWind Button", delay: 1.9, y: -400 },
];

export const HeroAnimation = () => {
  return (
    <div className="relative py-20 flex justify-center items-center overflow-visible">
      {/* Background "Cloud" area */}
      <div className="absolute -top-20 w-full h-40 bg-gradient-to-b from-transparent to-transparent flex justify-center items-end opacity-20 blur-sm pointer-events-none">
        <div className="w-[400px] h-20 bg-black/5 rounded-full" />
      </div>

      <IosFrame>
        <div className="p-6 h-full flex flex-col justify-end gap-3 pb-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-1 flex flex-col justify-center items-center text-center space-y-4"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">K</span>
            </div>
            <div className="space-y-1">
                <div className="h-2 w-24 bg-black/5 rounded-full mx-auto" />
                <div className="h-2 w-16 bg-black/5 rounded-full mx-auto" />
            </div>
          </motion.div>

          <div className="space-y-3 relative h-[200px] flex flex-col justify-end">
            {blocks.map((block) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, y: block.y, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: block.delay,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                className="w-full h-12 bg-white border border-black/10 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center px-4 gap-3"
              >
                <div className="w-6 h-6 bg-primary/5 rounded-md flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-black/60">
                  {block.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </IosFrame>

      {/* Floating Code Snippets */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 0.4, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute left-0 top-1/3 font-mono text-[10px] space-y-1 bg-white/50 p-3 rounded-lg border border-black/5 hidden lg:block"
      >
        <div className="text-primary italic">// Installing from registry</div>
        <div className="text-black/80">npx kibra add mobile-auth</div>
        <div className="text-black/40">Fetching primitives...</div>
      </motion.div>
    </div>
  );
};
