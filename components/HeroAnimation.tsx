"use client";

import React from "react";
import { motion } from "framer-motion";
import IosFrame from "./IosFrame";

const blocks = [
  { id: "toast", name: "Toast Primitive", delay: 0.5, y: -150 },
  { id: "modal", name: "Bottom Sheet", delay: 1.2, y: -250 },
  { id: "button", name: "NativeWind Button", delay: 1.9, y: -350 },
];

export const HeroAnimation = () => {
  return (
    <div className="relative flex justify-center items-center overflow-visible h-full min-h-[500px]">
      {/* Background "Cloud" area - constrained internally */}
      <div className="absolute top-1/4 w-full h-32 flex justify-center items-end opacity-20 blur-xl pointer-events-none">
        <div className="w-[300px] h-16 bg-primary rounded-full" />
      </div>

      {/* Scaled IosFrame for better fit - significantly reduced based on feedback */}
      <div className="transform scale-[0.80] sm:scale-[0.80] md:scale-[0.80] lg:scale-[0.80] xl:scale-80 origin-center transition-transform duration-700">
        <IosFrame>
          <div className="p-6 h-full flex flex-col justify-end gap-3 pb-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex-1 flex flex-col justify-center items-center text-center space-y-4"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">K</span>
              </div>
              <div className="space-y-1">
                  <div className="h-2 w-24 bg-foreground/5 rounded-full mx-auto" />
                  <div className="h-2 w-16 bg-foreground/5 rounded-full mx-auto" />
              </div>
            </motion.div>

            <div className="space-y-3 relative h-[200px] flex flex-col justify-end px-2">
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
                  className="w-full h-14 bg-card border border-border rounded-2xl shadow-sm flex items-center px-4 gap-3"
                >
                  <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                      <div className="w-2.5 h-2.5 bg-background rounded-full animate-pulse" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-foreground/50">
                    {block.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </IosFrame>
      </div>

      {/* Floating Code Snippets - repositioned to be tighter */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 0.8, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute -left-8 top-1/4 font-mono text-[9px] space-y-1 bg-card/80 backdrop-blur-sm p-4 rounded-2xl border border-border shadow-xl hidden xl:block z-50"
      >
        <div className="text-primary italic font-bold">// Registry Stream</div>
        <div className="text-foreground">npx kibra add mobile-auth</div>
        <div className="text-foreground/40">Fetching primitives...</div>
      </motion.div>
    </div>
  );
};
