"use client";

import React from 'react';

export default function Logo({ className = "", showText = true, size = "md" }: { className?: string, showText?: boolean, size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-16 h-16",
    lg: "w-32 h-32"
  };

  return (
    <div className={`flex ${showText ? 'flex-col items-center gap-2' : 'items-center'} ${className}`}>
      <div className={`relative ${sizes[size]} flex items-center justify-center shrink-0`}>
        {/* Emblem SVG */}
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary fill-none">
          {/* Central Circle */}
          <circle cx="50" cy="50" r="22" className="fill-primary/20 stroke-primary" strokeWidth="1" />
          
          {/* Petals */}
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M50 20 C55 20 60 30 50 40 C40 30 45 20 50 20"
              className="stroke-primary"
              strokeWidth="1.5"
              transform={`rotate(${i * 30}, 50, 50)`}
            />
          ))}
          
          {/* Outer Ring Detail */}
          <circle cx="50" cy="50" r="28" className="stroke-primary/30" strokeWidth="0.5" strokeDasharray="2 4" />
        </svg>
      </div>
      
      {showText && (
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold tracking-[0.2em] text-primary leading-none uppercase">Cascaid</h1>
          <p className="font-serif italic text-[0.6rem] tracking-[0.1em] text-text-muted mt-1 uppercase">Because unmet needs don't wait.</p>
        </div>
      )}
    </div>
  );
}
