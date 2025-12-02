import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = "relative font-semibold transition-all duration-300 rounded-lg font-poppins";

  const variantStyles = {
    primary: "bg-gradient-to-r from-primary-cyan to-primary-pink text-primary-dark hover:shadow-glow-lg",
    secondary: "bg-primary-purple text-white hover:shadow-glow-purple",
    ghost: "text-primary-cyan hover:bg-glass",
    outline: "border-2 border-primary-cyan text-primary-cyan hover:bg-glass",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      className={cn(baseStyles, variantStyles[variant], sizes[size], className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
