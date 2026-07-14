"use client";

import React, { useState } from "react";
import { CircuitSandbox } from "@/components/simulator/CircuitSandbox";
import { RoverArena } from "@/components/simulator/RoverArena";
import { Cpu, Terminal, Sparkles, BookOpen, HelpCircle, ShieldCheck } from "lucide-react";

export default function SimulatorPage() {
  const [activeMode, setActiveMode] = useState<"circuit" | "rover">("circuit");

  return (
    <div className="min-h-screen py-10 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROBOCAM INTERACTIVE VIRTUAL LAB v2.5</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.55]">
            កន្លែងពិសោធន៍ និងធ្វើ <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              <span className="font-sans tracking-normal">Simulation</span> មនុស្សយន្តលើ <span className="font-sans tracking-normal">Web / PWA</span>
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            សិស្សានុសិស្សអាចរៀនផ្គុំ និងសរសេរកូដបញ្ជាមនុស្សយន្តបានដោយសេរី ទាំងការតភ្ជាប់សៀគ្វី Arduino (Circuit Lab) និងការបញ្ជារថយន្តរ៉ូបូលើទីលាន 2D Canvas (Block Arena)។
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center bg-slate-900/90 p-1.5 rounded-2xl border border-white/10 self-start md:self-center">
          <button
            onClick={() => setActiveMode("circuit")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeMode === "circuit"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/25"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>តេស្តសៀគ្វី (Circuit Bench)</span>
          </button>
          <button
            onClick={() => setActiveMode("rover")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeMode === "rover"
                ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>បញ្ជា Rover (Block Arena)</span>
          </button>
        </div>
      </div>

      {/* Active Simulator Mode */}
      <div className="min-h-[600px] transition-all">
        {activeMode === "circuit" ? <CircuitSandbox /> : <RoverArena />}
      </div>

      {/* Educational Tips Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm font-mono">
            <BookOpen className="w-4 h-4" />
            <span>១. ហេតុអ្វីត្រូវរៀនតាម Simulator?</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            ការធ្វើ Simulation ជួយសិស្សានុសិស្សកុំឱ្យខ្លាចខូចឧបករណ៍ពិតប្រាកដ ឬឆ្លងចរន្តអគ្គិសនី។ អ្នកអាចសាកល្បងកូដរាប់រយដងមុននឹងដាក់លើ Hardware។
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-sm font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>២. ស្តង់ដារកូដ Arduino C++ ពិតប្រាកដ</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            រាល់កូដដែលកើតចេញពី Simulator នេះ គឺស្របតាមស្តង់ដារ C++ ដែលអាច Copy ទៅដាក់ក្នុង Arduino IDE និង Upload ចូលខួរក្បាល UNO/ESP32 បានភ្លាមៗ។
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm font-mono">
            <HelpCircle className="w-4 h-4" />
            <span>៣. សួរសំណួរ ឬបញ្ជូនគម្រោង</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            ប្រសិនបើអ្នកផ្គុំសៀគ្វីបានជោគជ័យ សូមផ្ញើរូបភាព ឬកូដមកកាន់ក្លឹប RoboCam ដើម្បីទទួលបានពិន្ទុ និងវិញ្ញាបនបត្រ STEM Certificate។
          </p>
        </div>
      </div>
    </div>
  );
}
