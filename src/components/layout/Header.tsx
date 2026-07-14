"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, Terminal, Sparkles, Play, BookOpen, Users } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: "ទំព័រដើម", href: "/" },
    { name: "ពិសោធន៍ Robot", href: "/simulator", isLive: true },
    { name: "វគ្គសិក្សា", href: "/courses" },
    { name: "ឯកសារ Guideline", href: "/guidelines" },
    { name: "បណ្តាញសាលា", href: "/partners" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 px-4 md:px-8 py-3 transition-all backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Clean Brand Logo & Title */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-md shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500 border border-slate-900"></span>
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
                RoboCam
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold">
                R&D
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-battambang tracking-wide hidden sm:block">
              Robot Cambodia • ស្រាវជ្រាវ & បណ្តុះបណ្តាល
            </span>
          </div>
        </Link>

        {/* Center: Sleek & Clean Pill Menu Bar (No Clutter) */}
        <nav className="hidden lg:flex items-center bg-slate-900/80 p-1.5 rounded-full border border-white/10 shadow-inner">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-xs xl:text-sm font-battambang flex items-center gap-1.5 transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm font-bold"
                    : "text-slate-300 hover:text-white hover:bg-white/5 font-medium"
                }`}
              >
                <span>{item.name}</span>
                {item.isLive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#00F0FF]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Single Sleek CTA Button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/simulator"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-slate-950 font-battambang font-bold text-xs sm:text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Terminal className="w-4 h-4 text-slate-950 shrink-0" />
            <span className="hidden sm:inline">សាកល្បង Simulator</span>
            <span className="sm:hidden">Simulator</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
