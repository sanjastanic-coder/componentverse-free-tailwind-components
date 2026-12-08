# ⚡ ComponentVerse — Free Tailwind & Next.js Components

> ⭐ **Like these free components?** Please give this repository a **Star** at the top right — it helps more developers discover our open-source modules!

Production-ready, **Zero-Dependency** animated UI components built for **Next.js** and **Tailwind CSS**.

> 🚀 **Want all 10+ Premium Animated Components?**  
> Unlock the full interactive catalog (including **Biometric Hold Trigger**, **Green Rooster Matrix**, **Quantum Particle Orbit**, **Cyber Text Glitch**, and weekly Tuesday Drops) at **[www.componentverse.space](https://componentverse.space)**!

---

🚀 **Want all 13+ Premium Animated Components?**

Unlock the full interactive catalog (including **Biometric Hold Trigger**, **Green Rooster Matrix**, **Quantum Particle Orbit**, **Neural Data Stream**, **Quantum Waveform**, and weekly Tuesday Drops) at **www.componentverse.space**!

### 💎 Available Plans on ComponentVerse

- **Free Starter ($0):** Test Free Modules (#02 Neon Glow Card & #11 Cyber Pulse Badge) immediately.
- **Pro Monthly ($19/mo):** Full access to all 13+ components & weekly Tuesday Drops.
- **All-Access Lifetime ($49 Early Bird — 50% Off ~~$99~~):** Limited to the first 20 launch spots. One-time payment for unlimited lifetime access to all modules & future drops.


👉 **[Explore Live Interactive Playground →](https://componentverse.space/pricing)**
# ComponentVerse - Free Cyberpunk Tailwind CSS Components

A collection of free, production-ready animated components built for Next.js and Tailwind CSS. Designed for high-performance telemetry layers, sci-fi interfaces, and futuristic webs.

🔗 Official Website: https://componentverse.space

🚀 Features
⚡ Optimized for Next.js: Copy, paste, and deploy in seconds.
🎨 Tailwind CSS Powered: Fully customizable styles.
👾 Futuristic Aesthetic: High-intensity neon glow, matrix layouts, and glitch effects.

📦 Included Free Components

### ⚡ Neon Glow Card Component (`NeonGlowCard.tsx`)
High-intensity cyan neon glow vectors with reactive data telemetry layers, high-precision tech corners, and an animated telemetry pulse.

Copy this code and deploy it in your project:

```tsx
import React from 'react';

interface NeonGlowCardProps {
  title?: string;
  description?: string;
  tag?: string;
  status?: 'active' | 'standby' | 'offline';
}

export const NeonGlowCard: React.FC<NeonGlowCardProps> = ({
  title = "DATA CORE SYNC",
  description = "Reactive matrix node established. Telemetry streams are operational and encrypted.",
  tag = "NODE // 074",
  status = "active"
}) => {
  
  const statusColors = {
    active: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
    standby: "bg-yellow-400 shadow-[0_0_8px_#facc15]",
    offline: "bg-red-500 shadow-[0_0_8px_#ef4444]"
  };

  return (
    <div className="relative group max-w-sm rounded-lg border border-cyan-500/30 bg-slate-950 p-6 font-mono text-cyan-400 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 -z-10 rounded-lg bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:4px_4px] opacity-20"></div>

      {/* Decorative Tech Corners */}
      <div className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-cyan-400"></div>
      <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-cyan-400"></div>
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-cyan-400"></div>
      <div className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-cyan-400"></div>

      {/* Component Header */}
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 text-xs tracking-widest text-cyan-500/70">
        <span>{tag}</span>
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${statusColors[status]}`}></span>
          <span className="uppercase text-[10px]">{status}</span>
        </div>
      </div>

      {/* Component Body */}
      <div className="mt-4">
        <h3 className="text-lg font-bold tracking-wider text-cyan-200 group-hover:text-cyan-400 transition-colors duration-200">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-cyan-400/80">
          {description}
        </p>
      </div>

      {/* Component Footer / Telemetry Detail */}
      <div className="mt-5 flex items-center justify-between text-[10px] text-cyan-600">
        <span>SYS.LOC // OUT_REACH</span>
        <span className="animate-pulse">● REC_STREAMING</span>
      </div>
      
    </div>
  );
};

export default NeonGlowCard;
```

### 📊 Cyber Telemetry Metric Card (`TelemetryMetricCard.tsx`)
A data-dense dashboard metric component designed for futuristic control panels. It features an automated neon loading bar, telemetry tracking borders, and real-time status stream animations.

Copy this code and deploy it in your project:

```tsx
import React from 'react';

interface TelemetryMetricCardProps {
  label?: string;
  value?: string;
  unit?: string;
  efficiency?: number;
  trend?: 'up' | 'down' | 'stable';
}

export const TelemetryMetricCard: React.FC<TelemetryMetricCardProps> = ({
  label = "QUANTUM CORE FLUX",
  value = "842.06",
  unit = "T/s",
  efficiency = 94.2,
  trend = "up"
}) => {
  
  const trendIcons = {
    up: "▲ INCOMING_MAX",
    down: "▼ REDUCING",
    stable: "■ CONSTANT"
  };

  const trendColors = {
    up: "text-emerald-400",
    down: "text-red-400",
    stable: "text-amber-400"
  };

  return (
    <div className="relative group max-w-sm rounded-lg border border-emerald-500/20 bg-neutral-950 p-5 font-mono text-emerald-400 transition-all duration-300 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]">
      
      {/* Laser Tech Borders */}
      <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>
      <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>

      {/* Header Matrix */}
      <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2 text-[9px] tracking-widest text-emerald-500/50">
        <span>SYS.MON // NETWORK_CORE</span>
        <span className={`${trendColors[trend]} font-bold animate-pulse`}>{trendIcons[trend]}</span>
      </div>

      {/* Metric Display */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.1)]">
          {value}
        </span>
        <span className="text-xs font-bold text-emerald-500/70 uppercase">{unit}</span>
      </div>

      {/* Progress Bar System */}
      <div className="mt-4">
        <div className="flex justify-between text-[10px] text-neutral-400 mb-1.5">
          <span>EFFICIENCY_RATE</span>
          <span className="text-white font-bold">{efficiency}%</span>
        </div>
        <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
          <div 
            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" 
            style={{ width: `${efficiency}%` }}
          ></div>
        </div>
      </div>

      {/* Telemetry Log Footer */}
      <div className="mt-4 pt-2 border-t border-emerald-500/5 flex items-center justify-between text-[9px] text-neutral-500">
        <span className="text-emerald-600/60 uppercase">{label}</span>
        <span className="font-bold">BUFF_OK</span>
      </div>
      
    </div>
  );
};

export default TelemetryMetricCard;
```
### 🔘 Neon Cyber Button (`NeonCyberButton.tsx`)
High-intensity interactive button with neon glow, corner accents, scan-line hover effect and multiple color variants (`cyan`, `emerald`, `magenta`).

Copy this code and deploy it in your project:

```tsx
import React from 'react';

interface NeonCyberButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: 'cyan' | 'emerald' | 'magenta';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const NeonCyberButton: React.FC<NeonCyberButtonProps> = ({
  children = "INITIATE_SEQUENCE",
  onClick,
  variant = 'cyan',
  size = 'md',
  className = '',
}) => {
  const variants = {
    cyan: {
      border: 'border-cyan-400/60',
      text: 'text-cyan-300',
      glow: 'hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]',
      bg: 'bg-cyan-950/40',
      accent: 'bg-cyan-400',
    },
    emerald: {
      border: 'border-emerald-400/60',
      text: 'text-emerald-300',
      glow: 'hover:shadow-[0_0_25px_rgba(16,185,129,0.45)]',
      bg: 'bg-emerald-950/40',
      accent: 'bg-emerald-400',
    },
    magenta: {
      border: 'border-fuchsia-400/60',
      text: 'text-fuchsia-300',
      glow: 'hover:shadow-[0_0_25px_rgba(232,121,249,0.45)]',
      bg: 'bg-fuchsia-950/40',
      accent: 'bg-fuchsia-400',
    },
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  const v = variants[variant];

  return (
    <button
      onClick={onClick}
      className={`
        relative group font-mono font-bold tracking-widest uppercase
        border ${v.border} ${v.bg} ${v.text} ${v.glow}
        ${sizes[size]}
        transition-all duration-300
        hover:scale-[1.03] active:scale-95
        overflow-hidden
        ${className}
      `}
    >
      <span className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${v.border}`} />
      <span className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${v.border}`} />
      <span className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${v.border}`} />
      <span className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${v.border}`} />
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <span className="relative z-10 flex items-center gap-2">
        <span className={`w-1.5 h-1.5 rounded-full ${v.accent} animate-pulse`} />
        {children}
      </span>
    </button>
  );
};

export default NeonCyberButton;
```

### 📡 Cyber Radar Pulse (`CyberRadarPulse.tsx`)
Animated radar scanner with rotating sweep, multiple pulse rings and customizable size/color. Perfect for loading states and status indicators.

Copy this code and deploy it in your project:

```tsx
import React from 'react';

interface CyberRadarPulseProps {
  size?: number;
  color?: 'cyan' | 'emerald' | 'magenta';
  label?: string;
  className?: string;
}

export const CyberRadarPulse: React.FC<CyberRadarPulseProps> = ({
  size = 120,
  color = 'cyan',
  label = "SCANNING...",
  className = '',
}) => {
  const colors = {
    cyan: {
      main: 'border-cyan-400',
      glow: 'shadow-[0_0_20px_rgba(34,211,238,0.4)]',
      text: 'text-cyan-400',
      dot: 'bg-cyan-400',
    },
    emerald: {
      main: 'border-emerald-400',
      glow: 'shadow-[0_0_20px_rgba(16,185,129,0.4)]',
      text: 'text-emerald-400',
      dot: 'bg-emerald-400',
    },
    magenta: {
      main: 'border-fuchsia-400',
      glow: 'shadow-[0_0_20px_rgba(232,121,249,0.4)]',
      text: 'text-fuchsia-400',
      dot: 'bg-fuchsia-400',
    },
  };

  const c = colors[color];

  return (
    <div className={`relative flex flex-col items-center gap-3 ${className}`}>
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div className={`absolute inset-0 rounded-full border ${c.main} opacity-20 animate-ping`} />
        <div className={`absolute inset-2 rounded-full border ${c.main} opacity-30`} />
        <div className={`absolute inset-4 rounded-full border ${c.main} opacity-50`} />
        <div className={`absolute inset-6 rounded-full border-2 ${c.main} ${c.glow} bg-black/40`} />
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{ animationDuration: '3s' }}
        >
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1/2 origin-bottom bg-gradient-to-t from-transparent to-current ${c.text} opacity-80`} />
        </div>
        <div className={`w-3 h-3 rounded-full ${c.dot} animate-pulse ${c.glow}`} />
      </div>

      {label && (
        <div className={`font-mono text-xs tracking-widest uppercase ${c.text} opacity-80`}>
          {label}
        </div>
      )}
    </div>
  );
};

export default CyberRadarPulse;
```
---

## ⚡ FREE MODULE #11: Cyber Pulse Badge (Tuesday Drop)

A zero-dependency interactive system status pill featuring a synchronized sonar pulse, laser hover sweep, and responsive telemetry counter.

```tsx
import React from 'react';

export interface CyberPulseBadgeProps
  extends React.HTMLAttributes<HTMLElement> {
  label?: string;
  metric?: string;
  interactive?: boolean;
  disabled?: boolean;
}

export function CyberPulseBadge({
  label = 'SYS_NODE // ACTIVE',
  metric = '99.98Hz',
  interactive = true,
  disabled = false,
  className = '',
  ...props
}: CyberPulseBadgeProps) {
  const baseClasses = [
    'group relative inline-flex max-w-full items-center gap-2.5 sm:gap-3 overflow-hidden rounded-full text-left',
    'border border-emerald-500/40 bg-zinc-950/90 px-3.5 py-1.5 sm:px-4',
    'font-mono text-[11px] sm:text-xs tracking-widest text-emerald-400',
    'shadow-[0_0_20px_rgba(16,185,129,0.18)] transition-all duration-300 select-none',
    interactive && !disabled
      ? 'cursor-pointer hover:border-emerald-400 hover:shadow-[0_0_28px_rgba(16,185,129,0.45)] active:scale-[0.98] active:border-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70'
      : '',
    disabled ? 'opacity-50 cursor-not-allowed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {interactive && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full group-active:translate-x-full"
        />
      )}

      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span
          className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${
            disabled ? 'hidden' : 'animate-ping motion-reduce:animate-none'
          }`}
        />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
      </span>

      <span className="relative z-10 truncate font-semibold text-emerald-300 transition-colors group-hover:text-white group-active:text-white">
        {label}
      </span>

      {metric && (
        <span className="relative z-10 shrink-0 whitespace-nowrap rounded border border-emerald-500/30 bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
          {metric}
        </span>
      )}
    </>
  );

  if (interactive) {
    return (
      <button
        type="button"
        disabled={disabled}
        className={baseClasses}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      role="status"
      className={baseClasses}
      {...(props as React.HTMLAttributes<HTMLDivElement>)}
    >
      {content}
    </div>
  );
}
```
### 📶 Cyber Signal Badge (`components/CyberSignalBadge.tsx`)

Synchronized telemetry status pill with animated signal bars, laser hover sweep, and real-time latency readout. 

*(Full source code for CyberSignalBadge.tsx is available in the components/CyberSignalBadge.tsx).*
### 🎁 Tuesday Drop Freebie — Glass Spotlight Pill (Zero Extra Dependencies)

A clean, modern SaaS status pill with zero-rerender pointer-tracking glow. Built with pure React & Tailwind CSS — **0KB extra animation libraries** and full `prefers-reduced-motion` support.

```tsx
"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

interface GlassSpotlightPillProps {
  children?: ReactNode;
  /** Set to true only when rendering dynamic live status updates (`role="status"` implies `aria-live="polite"`). */
  isStatus?: boolean;
  className?: string;
}

export default function GlassSpotlightPill({
  children = "New: ComponentVerse SaaS Collection",
  isStatus = false,
  className = "",
}: GlassSpotlightPillProps) {
  const pillRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !pillRef.current) return;
    const rect = pillRef.current.getBoundingClientRect();
    pillRef.current.style.setProperty("--cv-x", `${e.clientX - rect.left}px`);
    pillRef.current.style.setProperty("--cv-y", `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    if (!pillRef.current) return;
    pillRef.current.style.removeProperty("--cv-x");
    pillRef.current.style.removeProperty("--cv-y");
  };

  return (
    <div
      ref={pillRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role={isStatus ? "status" : undefined}
      className={[
        "group relative inline-flex items-center gap-2 overflow-hidden rounded-full",
        "border border-white/15 bg-neutral-950/90 px-4 py-1.5",
        "text-xs font-medium text-neutral-200 shadow-sm",
        "transition-colors duration-300 hover:border-white/30",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Zero-rerender mouse spotlight glow (fine-pointer devices only) */}
      <span
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(100px circle at var(--cv-x, 50%) var(--cv-y, 50%), rgba(255, 255, 255, 0.18), transparent 80%)",
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 motion-reduce:hidden"
      />

      {/* Status dot (remains clearly visible when reduced-motion is enabled) */}
      <span aria-hidden="true" className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-emerald-500/30" />
      </span>

      {/* Label */}
      <span className="relative z-10">{children}</span>
    </div>
  );
}
```

👉 **Want 14+ more zero-dependency animated components?** Check out the full library at [componentverse.space](https://componentverse.space).

💎 Want More? Get All-Access Lifetime!
Unlock our full premium catalog including:
* **Green Rooster Matrix** (Procedural emerald core telemetry layers)
* **Cyber Text Glitch** (Realtime typographic interference)
* **Matrix Text Decoder** (Cyberpunk hover effect)

---

## 🚀 NEW RELEASE: Premium Drop #09 — Quantum Particle Orbit

An ultra-dense mathematical canvas tracking vector network designed for futuristic landing heroes and high-precision telemetry interfaces. 

### ✨ Features (Drop #09)
- **Mathematical Spline Matrix:** Real-time orbital calculations rendering particle trajectories natively via GPU canvas.
- **Anisotropic Drag Interceptor:** Interactive particle collision tracking that reacts instantly to mouse movements.
- **Cyberpunk Telemetry Core:** Fully customizable particle density, velocity arrays, and high-intensity ambient neon tails.

🔒 **PREMIUM ONLY:** This component is part of our elite Volume Catalog. The source code is compiled and locked behind our secure gateway for verified developers.

👉 Unlock Lifetime Access & Explore Premium Drop #09 on [ComponentVerse.space](https://componentverse.space)


---

## 🚀 NEW RELEASE: Premium Drop #12 — Neural Data Stream

An interactive 2D Canvas telemetry matrix rendering high-velocity neural data streams with real-time pointer acceleration.

🔒 **PREMIUM ONLY:** Experience the live interactive demo on [www.componentverse.space](https://componentverse.space).

## 🚀 NEW RELEASE: Premium Drop #13 — Quantum Waveform

Dual-harmonic 2D canvas wave synthesizer with interactive hover frequency boost (`432.0 Hz`).

🔒 **PREMIUM ONLY:** Experience the live interactive demo on www.componentverse.space.

---

## 🎁 FREE TUESDAY DROP: Glass Spotlight Pill (Zero Extra Dependencies)
*Sažetak koda za GlassSpotlightPill komponentu (React & Tailwind CSS) možete pronaći u referentnom dokumentu.*

## 🚀 NEW RELEASE: Premium Drop #14 — Linear Shimmer Button
An accessible, high-converting SaaS CTA button with a smooth skew shimmer beam, `focus-visible` keyboard polish, and full `prefers-reduced-motion` support.

🔒 **PREMIUM ONLY:** Experience the live interactive demo on [www.componentverse.space](https://componentverse.space).


