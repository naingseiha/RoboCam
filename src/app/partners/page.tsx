"use client";

import React, { useState } from "react";
import { SchoolNetworkMap } from "@/components/partners/SchoolNetworkMap";
import { PartnershipInquiryForm } from "@/components/partners/PartnershipInquiryForm";
import { School, Sparkles, PlusCircle } from "lucide-react";

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState<"directory" | "inquiry">("directory");

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 max-w-6xl mx-auto w-full flex flex-col gap-10 font-battambang">
      {/* Central Centered Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono tracking-wider w-fit mx-auto">
          <Sparkles className="w-3 h-3" />
          <span>ROBOCAM CAMBODIA STEM SCHOOL NETWORK</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-[1.55] tracking-tight">
          បណ្តាញសាលាសហការ និងបើកក្លឹប Robotics
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          យើងធ្វើការជិតស្និទ្ធជាមួយសាលាបឋម មធ្យម និងវិទ្យាល័យទូទាំងប្រទេសកម្ពុជា ដើម្បីពង្រីកការអប់រំ STEM, បណ្តុះបណ្តាលគ្រូ និងផ្តល់ឧបករណ៍ពិសោធន៍។
        </p>

        {/* Clean Apple-style Segmented Control */}
        <div className="mt-4 flex items-center bg-slate-900/60 p-1 rounded-full border border-white/5 w-fit mx-auto">
          <button
            onClick={() => setActiveTab("directory")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs transition-all ${
              activeTab === "directory"
                ? "bg-slate-800 text-cyan-300 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <School className="w-3.5 h-3.5" />
            <span>តារាងសាលាសហការ (School Directory)</span>
          </button>
          <button
            onClick={() => setActiveTab("inquiry")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs transition-all ${
              activeTab === "inquiry"
                ? "bg-slate-800 text-cyan-300 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>ទម្រង់ស្នើសុំសហការ (Join Inquiry)</span>
          </button>
        </div>

        {/* Clean, minimalist inline statistics highlights (No Clutter Boxes) */}
        {activeTab === "directory" && (
          <div className="mt-2 flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400 font-bold font-sans">45+</span> សាលាសហការ
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5">
              <span className="text-purple-400 font-bold font-sans">120+</span> គ្រូបណ្តុះបណ្តាល
            </span>
            <span className="text-slate-800">•</span>
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-400 font-bold font-sans">100%</span> គាំទ្របច្ចេកទេស
            </span>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="transition-all">
        {activeTab === "directory" ? (
          <div className="flex flex-col gap-10">
            <SchoolNetworkMap />

            {/* Apple style call-to-action bottom panel */}
            <div className="rounded-3xl p-8 border border-white/5 text-center flex flex-col items-center gap-3 bg-[#0B0F19]">
              <h3 className="text-base sm:text-lg font-bold text-white">
                តើសាលារបស់អ្នកចង់សហការជាមួយ RoboCam ឬទេ?
              </h3>
              <p className="text-xs text-slate-400 max-w-md">
                យើងខ្ញុំផ្តល់ជូនកញ្ចប់ឧបករណ៍ Starter Kit សម្រាប់ការរៀនសូត្រ ព្រមទាំងវគ្គបណ្តុះបណ្តាលឥតគិតថ្លៃ។
              </p>
              <button
                onClick={() => setActiveTab("inquiry")}
                className="mt-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-105"
              >
                បំពេញទម្រង់ស្នើសុំសហការ
              </button>
            </div>
          </div>
        ) : (
          <PartnershipInquiryForm />
        )}
      </div>
    </div>
  );
}
