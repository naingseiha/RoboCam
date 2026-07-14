"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Cpu, Play, BookOpen, Users } from "lucide-react";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "ទំព័រដើម", href: "/", icon: Sparkles },
    { name: "Simulator", href: "/simulator", icon: Cpu, isPrimary: true },
    { name: "វគ្គសិក្សា", href: "/courses", icon: Play },
    { name: "សៀវភៅ", href: "/guidelines", icon: BookOpen },
    { name: "បណ្តាញ", href: "/partners", icon: Users },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-white/10 px-2 py-2 pb-safe shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
      <nav className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          
          if (item.isPrimary) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative -top-4 flex flex-col items-center"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-slate-950 scale-110 shadow-cyan-500/50"
                    : "bg-slate-900 border-2 border-cyan-500/50 text-cyan-400 hover:border-cyan-400"
                }`}>
                  <Icon className="w-7 h-7" />
                </div>
                <span className={`text-[11px] font-battambang font-bold mt-1 transition-colors ${
                  isActive ? "text-cyan-300" : "text-slate-400"
                }`}>
                  {item.name}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl font-battambang transition-all duration-200 ${
                isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "scale-110" : ""}`} />
              <span className={`text-[10px] mt-1 ${isActive ? "font-bold" : "font-medium"}`}>
                {item.name}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-0.5 shadow-[0_0_8px_#00F0FF]" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
