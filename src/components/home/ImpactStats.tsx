"use client";

import React from "react";
import Link from "next/link";
import { Users, School, BookOpen, Cpu, Award, MapPin, ArrowRight, CheckCircle } from "lucide-react";
import { formatKhmerEnglish } from "@/utils/format";

export function ImpactStats() {
  const stats = [
    {
      labelKm: "សិស្សានុសិស្សកំពុងសិក្សា",
      labelEn: "Active Students & Kids",
      value: "4,850+",
      sub: "បឋមសិក្សា ដល់ វិទ្យាល័យ",
      icon: Users,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/30",
    },
    {
      labelKm: "សាលារៀនសហការទូទាំងប្រទេស",
      labelEn: "Partner Schools & STEM Labs",
      value: "45+",
      sub: "ភ្នំពេញ, សៀមរាប, បាត់ដំបង...",
      icon: School,
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/30",
    },
    {
      labelKm: "គម្រោង និងសៀគ្វី Simulator",
      labelEn: "Simulated Robot Circuits",
      value: "18,200+",
      sub: "ពិសោធន៍ផ្ទាល់លើ App",
      icon: Cpu,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/30",
    },
    {
      labelKm: "សៀវភៅ Guideline & វីដេអូ",
      labelEn: "STEM Guidelines & Lessons",
      value: "120+",
      sub: "ឯកសារខ្មែរ & អង់គ្លេស",
      icon: BookOpen,
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/30",
    },
  ];

  const featuredSchools = [
    { name: "វិទ្យាល័យព្រះស៊ីសុវត្ថិ (សាលារៀនជំនាន់ថ្មី NGS)", province: "រាជធានីភ្នំពេញ", students: "650+ នាក់", badge: "STEM LAB PARTNER" },
    { name: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP - FE)", province: "រាជធានីភ្នំពេញ", students: "R&D Lab", badge: "HUMANOID R&D" },
    { name: "វិទ្យាល័យ ១០ មករា ១៩៧៩", province: "ខេត្តសៀមរាប", students: "420+ នាក់", badge: "ROBOTICS CLUB" },
    { name: "វិទ្យាល័យព្រះមុនីវង្ស", province: "ខេត្តបាត់ដំបង", students: "380+ នាក់", badge: "STEM LAB PARTNER" },
  ];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden px-4 md:px-8 bg-[#0A0E1A]">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Counter Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              សមិទ្ធផល និងការរីកចម្រើន <br />
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                សហគមន៍វិស្វករមនុស្សយន្តកម្ពុជា
              </span>
            </h2>
            <p className="text-sm text-slate-400 mt-3">
              ទិន្នន័យជាក់ស្តែងនៃសិស្សានុសិស្ស និងសាលារៀនដែលកំពុងប្រើប្រាស់ប្រព័ន្ធ RoboCam សម្រាប់រៀន និងបង្កើតគម្រោង។
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col justify-between gap-4 relative overflow-hidden group hover:border-cyan-500/50 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-2xl border ${item.bg}`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                      VERIFIED_STATS
                    </span>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono group-hover:scale-105 transition-transform origin-left">
                      {item.value}
                    </div>
                    <h4 className="text-sm font-bold text-slate-200 mt-1 leading-[1.55]">
                      {formatKhmerEnglish(item.labelKm)}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {item.labelEn} • {item.sub}
                    </p>
                  </div>
                  <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden mt-1">
                    <div className={`h-full w-4/5 bg-gradient-to-r ${item.color.includes("cyan") ? "from-cyan-500 to-blue-500" : item.color.includes("purple") ? "from-purple-500 to-pink-500" : item.color.includes("emerald") ? "from-emerald-500 to-teal-500" : "from-amber-500 to-orange-500"} rounded-full`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Featured Schools Collaboration Showcase Banner */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-cyan-500/30 relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 flex flex-col gap-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold w-fit mx-auto lg:mx-0">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>កិច្ចសហការជាមួយសាលារៀននៅកម្ពុជា</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-[1.55]">
                បើកក្លឹប <span className="font-sans font-bold tracking-normal">Robotics</span> & <span className="font-sans font-bold tracking-normal">STEM Lab</span> នៅសាលារបស់អ្នក
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                RoboCam សហការជាមួយសាលាបឋមសិក្សា មធ្យមសិក្សា និងវិទ្យាល័យនានា ក្នុងការផ្តល់ជូននូវ៖ <br />
                • កញ្ចប់ឧបករណ៍សៀគ្វី និងរ៉ូបូសម្រាប់រៀន (Starter Kits)<br />
                • វគ្គបណ្តុះបណ្តាលសម្រាប់លោកគ្រូ-អ្នកគ្រូ STEM (Teacher Training)<br />
                • កម្មវិធីសិក្សាស្របតាមស្តង់ដារក្រសួងអប់រំ និងអន្តរជាតិ
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/partners"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg"
                >
                  <span>មើលតារាងសាលាសហការ និងចុះឈ្មោះ</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* School Network Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {featuredSchools.map((school, sIdx) => (
                <div
                  key={sIdx}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between gap-2 shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
                      {school.badge}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">{school.students}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white leading-snug mt-1">
                    {school.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{school.province}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
