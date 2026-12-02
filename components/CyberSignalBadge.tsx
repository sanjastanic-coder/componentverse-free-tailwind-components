"use client";

import React, { useState } from "react";

interface CyberSignalBadgeProps {
  label?: string;
  statusText?: string;
  latencyMs?: number;
}

export default function CyberSignalBadge({
  label = "SYS_NODE",
  statusText = "ACTIVE",
  latencyMs = 12,
}: CyberSignalBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-950/90 border border-emerald-500/30 text-xs font-mono tracking-wider text-emerald-400 overflow-hidden select-none cursor-pointer transition-all duration-300 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
    >
      {/* Laser hover sweep line */}
      <span
        className={
          "pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent skew-x-12 transition-transform duration-700 ease-out " +
          (isHovered ? "translate-x-[250%]" : "-translate-x-[150%]")
        }
      />

      {/* Pulsing status dot */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>

      {/* Node label & status */}
      <span className="relative z-10 font-semibold text-slate-200">
        {label} <span className="text-emerald-500/60">//</span>{" "}
        <span className="text-emerald-400">{statusText}</span>
      </span>

      {/* 3 animated signal bars */}
      <span className="relative z-10 flex items-end gap-0.5 h-3" aria-hidden="true">
        <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        <span className="w-0.5 h-2.5 bg-emerald-400 rounded-full animate-pulse [animation-delay:150ms]" />
        <span className="w-0.5 h-3 bg-emerald-400 rounded-full animate-pulse [animation-delay:300ms]" />
      </span>

      {/* Latency readout */}
      <span className="relative z-10 pl-2 border-l border-emerald-500/20 text-[11px] text-emerald-300/90">
        {isHovered ? Math.max(4, latencyMs - 5) : latencyMs}ms
      </span>
    </div>
  );
}
