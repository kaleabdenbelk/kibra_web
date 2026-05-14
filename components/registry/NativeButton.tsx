"use client";

import * as React from "react";
import { Pressable, Text, View, ActivityIndicator } from "react-native";
import { cssInterop } from "nativewind";

// Register React Native components for NativeWind v4 support on web
cssInterop(Pressable, { className: "style" });
cssInterop(Text, { className: "style" });
cssInterop(View, { className: "style" });
cssInterop(ActivityIndicator, { className: "style" });

interface NativeButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  loading?: boolean;
  className?: string;
}

export function NativeButton({ 
  label, 
  onPress, 
  variant = "primary", 
  loading = false,
  className 
}: NativeButtonProps) {
  const variants = {
    primary: "bg-primary border-primary/20 shadow-lg shadow-primary/20",
    secondary: "bg-secondary border-border/10",
    ghost: "bg-transparent border-transparent",
    destructive: "bg-destructive/10 border-destructive/20"
  };

  const textVariants = {
    primary: "text-primary-foreground",
    secondary: "text-foreground",
    ghost: "text-primary",
    destructive: "text-destructive"
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      className={`
        flex-row items-center justify-center
        px-8 h-14 rounded-2xl border
        active:scale-95 active:opacity-80
        transition-all duration-200
        ${variants[variant]}
        ${className}
      `}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "white" : "#72a0ff"} />
      ) : (
        <Text className={`text-md font-black uppercase tracking-widest ${textVariants[variant]}`}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
