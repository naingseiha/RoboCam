"use client";

import React from "react";
import Link from "next/link";
import { Terminal, Play, Sparkles, ArrowRight, Cpu, ShieldCheck, Zap, Layers } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-8 pb-20 md:pt-16 md:pb-32 overflow-hidden px-4 md:px-8">
      {/* Background Cyber Glow Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none animate-float" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Text Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/40 shadow-lg shadow-cyan-500/10 w-fit mx-auto lg:mx-0 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-xs font-semibold text-cyan-300 tracking-wide">
              កម្ពុជាឆ្ពោះទៅកាន់បច្ចេកវិទ្យាមនុស្សយន្ត (HUMANOID ROBOTICS R&D)
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.55]">
            អនាគតបច្ចេកវិទ្យា <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-sans tracking-normal">
              Robot Cambodia
            </span>{" "}
            ចាប់ផ្តើមពីទីនេះ!
          </h1>

          {/* Subtitle / Mission */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            បណ្តុះបណ្តាលកុមារ និងយុវជនកម្ពុជាពីកម្រិតបឋមសិក្សា ដល់វិទ្យាល័យ តាមរយៈការរៀនសរសេរកូដបញ្ជា Robot, តភ្ជាប់សៀគ្វី, ថ្នាក់បង្រៀនវីដេអូ, សៀវភៅ Guideline និងការធ្វើ <span className="text-cyan-400 font-semibold">Simulation ផ្ទាល់នៅលើ App</span> ដោយមិនចាំបាច់មានឧបករណ៍ថ្លៃៗ!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/simulator"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/25 hover:scale-[1.03] transition-all duration-200 group"
            >
              <Terminal className="w-5 h-5 text-slate-950 transition-transform group-hover:rotate-12" />
              <span>បើកប្រើ Simulator ឥឡូវនេះ</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/courses"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-white/15 hover:border-cyan-500/50 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-md"
            >
              <Play className="w-4 h-4 text-cyan-400 fill-cyan-400/30" />
              <span>ចូលរៀនវគ្គសិក្សា STEM</span>
            </Link>
          </div>

          {/* Mini Highlights Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 text-xs sm:text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>គាំទ្រ PWA & Offline</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>សៀគ្វី & ប្លុក Simulation</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <Layers className="w-4 h-4 text-purple-400 shrink-0" />
              <span>សហការជាមួយសាលា</span>
            </div>
          </div>
        </div>

        {/* Right Futuristic Visual Card / Hologram Preview */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Outer Glowing Cyber Frame */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-600 to-blue-500 opacity-30 blur-xl animate-pulse-glow" />
            
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl overflow-hidden bg-slate-950/80">
              {/* Header inside HUD */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">SIMULATOR_CORE_v2.5.kh</span>
                </div>
                <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/40">
                  ONLINE 100%
                </span>
              </div>

              {/* Holographic Robot Visual Showcase */}
              <div className="relative h-64 sm:h-72 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/20 flex flex-col items-center justify-center p-6 overflow-hidden group">
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f0ff10_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff10_1px,transparent_1px)] bg-[size:24px_24px]" />
                
                {/* Scanning HUD Line animation */}
                <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-75 shadow-[0_0_12px_#00F0FF] animate-[scanline_3s_linear_infinite]" />

                {/* Central Futuristic Core / Robot Arm Avatar */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-blue-500/20 border-2 border-cyan-400/60 flex items-center justify-center shadow-[0_0_35px_rgba(0,240,255,0.3)] animate-float">
                    <Cpu className="w-14 h-14 text-cyan-300 drop-shadow-[0_0_10px_#00F0FF]" />
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-xs font-mono text-cyan-400 font-bold tracking-widest uppercase">
                      ROBOCAM ROVER & ARM SYSTEM
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 font-medium">
                      Sensor: Ultrasonic (24cm) • Servo: 90° • Motor: 180 RPM
                    </div>
                  </div>
                </div>

                {/* Floating HUD Badges */}
                <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ARDUINO_UNO_ACTIVE
                </div>
                <div className="absolute top-3 right-3 bg-purple-950/80 border border-purple-500/40 rounded-lg px-2.5 py-1 text-[10px] font-mono text-purple-300 flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3 h-3 text-purple-400" />
                  AI_HUMANOID_R&D
                </div>
              </div>

              {/* Bottom Quick Test Launch */}
              <div className="mt-6 flex items-center justify-between gap-3 bg-slate-900/90 p-3.5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 font-bold">
                    KH
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-bold text-white truncate">គម្រោងស្វ័យប្រវត្តិចៀសវាងឧបសគ្គ</div>
                    <div className="text-[10px] text-slate-400">Obstacle Avoidance Robot Bot v1</div>
                  </div>
                </div>
                <Link
                  href="/simulator"
                  className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shrink-0 transition-colors shadow-md"
                >
                  តេស្តឥឡូវនេះ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
