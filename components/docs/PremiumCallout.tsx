"use client";

import React from "react";
import { Info, AlertCircle, CheckCircle2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PremiumCalloutProps {
  children: React.ReactNode;
  type?: "info" | "warning" | "success" | "error" | "premium";
  title?: string;
  className?: string;
}

export function PremiumCallout({ 
  children, 
  type = "info", 
  title,
  className 
}: PremiumCalloutProps) {
  const icons = {
    info: Info,
    warning: AlertCircle,
    success: CheckCircle2,
    error: AlertCircle,
    premium: Zap
  };
  
  const Icon = icons[type];

  const variants = {
    info: "bg-primary/5 border-primary/20 text-primary shadow-primary/5",
    warning: "bg-amber-500/5 border-amber-500/20 text-amber-500 shadow-amber-500/5",
    success: "bg-emerald-500/5 border-emerald-500/20 text-emerald-500 shadow-emerald-500/5",
    error: "bg-destructive/5 border-destructive/20 text-destructive shadow-destructive/5",
    premium: "bg-primary/10 border-primary/30 text-primary-vibrant shadow-primary/10"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "relative my-8 p-6 rounded-[2rem] border backdrop-blur-sm shadow-xl flex gap-5 overflow-hidden group/callout",
        variants[type],
        className
      )}
    >
      {/* Background Accent */}
      <div className={cn(
        "absolute -right-12 -top-12 w-32 h-32 blur-3xl opacity-10 transition-opacity group-hover/callout:opacity-20",
        type === "warning" ? "bg-amber-500" : "bg-primary"
      )} />

      <div className={cn(
        "flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center border",
        type === "premium" ? "bg-primary/20 border-primary/40 ring-4 ring-primary/10" : "bg-muted/10 border-border/5"
      )}>
        <Icon className={cn("w-6 h-6", type === "premium" && "animate-pulse")} />
      </div>

      <div className="flex-1 space-y-1">
        {title && (
          <h4 className="text-sm font-black uppercase tracking-widest opacity-80 mb-2">
            {title}
          </h4>
        )}
        <div className="text-[15px] leading-relaxed font-light opacity-60 group-hover/callout:opacity-80 transition-opacity">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
