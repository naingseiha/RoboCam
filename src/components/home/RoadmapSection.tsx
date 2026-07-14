"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles, Sliders, Cpu, Bot, Rocket, ShieldCheck } from "lucide-react";
import { formatKhmerEnglish } from "@/utils/format";

export function RoadmapSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const roadmapLevels = [
    {
      level: "Level 1",
      titleKm: "កម្រិតបឋមសិក្សា (Elementary STEM)",
      titleEn: "Basic Sensors & Block Logic Coding",
      badge: "ថ្នាក់ទី ១ ដល់ ទី ៦",
      color: "from-cyan-500 to-blue-600",
      borderColor: "border-cyan-500/50",
      icon: Sliders,
      description: "រៀនស្គាល់គ្រឿងបន្លាស់មូលដ្ឋានដូចជា ម៉ូទ័រ, អំពូល LED, និងសេនស័រចាប់ចម្ងាយ (Ultrasonic Sensor) តាមរយៈការផ្គុំ និងសរសេរកូដបែបប្លុក (Drag & Drop Block Coding) ដែលងាយស្រួលយល់ និងសប្បាយរីករាយ។",
      skills: [
        "ស្គាល់ពីសៀគ្វីអគ្គិសនីមូលដ្ឋាន និងការប្រើប្រាស់ថ្ម 3.7V / 5V",
        "សរសេរកូដបញ្ជាអំពូលចរាចរណ៍ និងសំឡេង Buzzer បញ្ចេញបទភ្លេង",
        "បង្កើតរថយន្តរ៉ូបូបញ្ជាតាមរយៈប៊្លូធូស (Bluetooth Smart Car)",
        "ពិសោធន៍លើ App RoboCam Simulator ដោយមិនចាំបាច់មានគ្រឿងពិត"
      ],
      ctaText: "ចូលមើលមេរៀនបឋមសិក្សា",
      ctaLink: "/courses?level=elementary"
    },
    {
      level: "Level 2",
      titleKm: "កម្រិតមធ្យមសិក្សា (Middle School)",
      titleEn: "Microcontrollers, C++ & Smart Automation",
      badge: "ថ្នាក់ទី ៧ ដល់ ទី ៩",
      color: "from-blue-500 to-purple-600",
      borderColor: "border-blue-500/50",
      icon: Cpu,
      description: "ឈានចូលកាន់ការប្រើប្រាស់ខួរក្បាលបញ្ជា Arduino UNO និង ESP32 ជាមួយនឹងការសរសេរកូដភាសា C++ ដំបូង។ សិស្សានុសិស្សនឹងអាចបង្កើតគម្រោងស្វ័យប្រវត្តិកម្មសម្រាប់គេហដ្ឋាន និងកសិកម្មឆ្លាតវៃ។",
      skills: [
        "សរសេរកូដ C++ លើ Arduino IDE និងការអានទិន្នន័យពី Sensor ផ្សេងៗ",
        "ប្រព័ន្ធស្រោចទឹកដំណាំស្វ័យប្រវត្តិតាមសីតុណ្ហភាព និងសំណើមដី (Smart Farm)",
        "រថយន្តរ៉ូបូចៀសវាងឧបសគ្គ និងដើរតាមខ្សែបន្ទាត់ (Line Follower Bot)",
        "ភ្ជាប់ប្រព័ន្ធ IoT (Internet of Things) បញ្ជាតាមទូរស័ព្ទដៃ"
      ],
      ctaText: "ចូលមើលមេរៀនមធ្យមសិក្សា",
      ctaLink: "/courses?level=middle"
    },
    {
      level: "Level 3",
      titleKm: "កម្រិតវិទ្យាល័យ (High School R&D)",
      titleEn: "Advanced Robotics, Kinematics & ROS Basics",
      badge: "ថ្នាក់ទី ១០ ដល់ ទី ១២",
      color: "from-purple-500 to-pink-600",
      borderColor: "border-purple-500/50",
      icon: Bot,
      description: "រៀនអំពីមេកានិចកម្រិតខ្ពស់ (Kinematics & Dynamics), ដៃមនុស្សយន្ត (Robotic Arm 4-6 DOF), ការប្រើប្រាស់ Raspberry Pi, និងការសរសេរកូដ Python / ROS សម្រាប់ប្រកួតប្រជែងថ្នាក់ជាតិ និងអន្តរជាតិ។",
      skills: [
        "ការគណនាមុំ និងចលនារបស់ដៃមនុស្សយន្ត 6 Degrees of Freedom",
        "ប្រព័ន្ធកាមេរ៉ាចាប់យករូបភាព និងពណ៌ (Computer Vision with OpenCV)",
        "ការសរសេរកូដ Python និងការគ្រប់គ្រងម៉ូទ័រ Stepper / High-torque Servo",
        "ការរៀបចំគម្រោងប្រកួត Robocon / STEM Cambodia National Competition"
      ],
      ctaText: "ចូលមើលមេរៀនវិទ្យាល័យ",
      ctaLink: "/courses?level=high"
    },
    {
      level: "Advanced",
      titleKm: "អនាគតមនុស្សយន្តកម្ពុជា (Humanoid R&D Lab)",
      titleEn: "AI Humanoid Engineering & Bipedal Robotics",
      badge: "សាកលវិទ្យាល័យ & ក្រុមស្រាវជ្រាវ",
      color: "from-emerald-400 via-cyan-500 to-blue-600",
      borderColor: "border-emerald-500/50",
      icon: Rocket,
      description: "គោលដៅរយៈពេលវែងរបស់ RoboCam ក្នុងការស្រាវជ្រាវ និងអភិវឌ្ឍន៍មនុស្សយន្តមានរូបរាងដូចមនុស្ស (Humanoid Robot) ដែលអាចដើរពីរជើង គិតពិចារណាដោយ AI និងជួយការងារក្នុងសង្គមកម្ពុជានាថ្ងៃអនាគត។",
      skills: [
        "Bipedal Locomotion & Dynamic Balance Control (ការដើរពីរជើងរក្សាលំនឹង)",
        "Embedded AI & Neuromorphic Computing សម្រាប់មនុស្សយន្ត",
        "Custom PCB Design, 3D Printing, & Carbon Fiber Actuator Housing",
        "ការសហការស្រាវជ្រាវជាមួយមន្ទីរពិសោធន៍អន្តរជាតិ និងសាកលវិទ្យាល័យ"
      ],
      ctaText: "ស្វែងយល់ពីប្លង់ស្រាវជ្រាវ Humanoid",
      ctaLink: "/guidelines?topic=humanoid"
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-950/80 border-t border-b border-white/10 relative overflow-hidden px-4 md:px-8">
      {/* Glow backdrop */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>ROBOCAM CURRICULUM ROADMAP</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.55]">
            ផែនទីបណ្តុះបណ្តាល និងស្រាវជ្រាវ <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              ពីកម្រិតមូលដ្ឋាន ដល់ <span className="font-sans tracking-normal font-bold">Humanoid Robot</span>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed">
            យើងរៀបចំកម្មវិធីសិក្សាជាដំណាក់កាលច្បាស់លាស់ ដើម្បីជួយសិស្សានុសិស្សកម្ពុជាចាប់យកចំណេះដឹងវិស្វកម្មមនុស្សយន្តប្រកបដោយទំនុកចិត្ត និងភាពច្នៃប្រឌិត។
          </p>
        </div>

        {/* Level Tabs Switcher (Mobile/Tablet friendly) */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-2.5 px-1.5 mb-8 sm:mb-12 no-scrollbar">
          {roadmapLevels.map((lvl, index) => {
            const Icon = lvl.icon;
            const isSelected = activeTab === index;
            return (
              <button
                key={lvl.level}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2.5 px-4 sm:px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  isSelected
                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/15"
                    : "bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-cyan-400 animate-bounce" : ""}`} />
                <span>{lvl.level}: {lvl.badge}</span>
              </button>
            );
          })}
        </div>

        {/* Active Level Card Content */}
        <div className="relative">
          {roadmapLevels.map((lvl, index) => {
            if (activeTab !== index) return null;
            const Icon = lvl.icon;
            return (
              <div
                key={lvl.level}
                className="glass-panel rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-2xl animate-[fadeIn_0.3s_ease-out]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column Description */}
                  <div className="lg:col-span-7 flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lvl.color} flex items-center justify-center text-slate-950 shadow-lg shrink-0`}>
                        <Icon className="w-8 h-8 text-slate-950" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-cyan-400 font-extrabold uppercase tracking-wider">
                            {lvl.level}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                            {lvl.badge}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1 leading-[1.55]">
                          {formatKhmerEnglish(lvl.titleKm)}
                        </h3>
                        <p className="text-xs font-mono text-slate-400">
                          {lvl.titleEn}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
                      {lvl.description}
                    </p>

                    <div className="flex flex-col gap-3 pt-2">
                      <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                        <ShieldCheck className="w-4 h-4" />
                        ចំណុចគន្លឹះ និងជំនាញដែលទទួលបាន៖
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {lvl.skills.map((skill, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-2.5 bg-slate-900/60 p-3 rounded-xl border border-white/5">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span className="text-xs text-slate-300 font-medium leading-relaxed">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                      <Link
                        href={lvl.ctaLink}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition-all"
                      >
                        <span>{lvl.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 border border-white/15 hover:border-cyan-500/50 text-white font-bold text-xs sm:text-sm transition-colors"
                      >
                        <span>ពិសោធន៍ក្នុង Simulator</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Column Cyber Schematic Illustration Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-slate-900/90 border border-white/10 p-6 flex flex-col gap-4 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl" />
                      
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-mono font-bold text-slate-400">CURRICULUM_SCHEMATIC.SYS</span>
                        <span className="text-[10px] font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-bold">
                          KHMER STEM STANDARDS
                        </span>
                      </div>

                      <div className="flex flex-col gap-3 py-4">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-white/5">
                          <span className="text-xs text-slate-300 font-bold">កម្រិតលំបាក (Difficulty)</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4].map((star) => (
                              <div
                                key={star}
                                className={`w-3 h-3 rounded-full ${
                                  star <= index + 1 ? "bg-cyan-400 shadow-[0_0_8px_#00F0FF]" : "bg-slate-800"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-white/5">
                          <span className="text-xs text-slate-300 font-bold">រយៈពេលសិក្សាគំរូ (Duration)</span>
                          <span className="text-xs font-mono text-cyan-300 font-bold">៣ ទៅ ៦ ខែ (ក្នុងមួយកម្រិត)</span>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-white/5">
                          <span className="text-xs text-slate-300 font-bold">ឧបករណ៍ប្រើប្រាស់ (Equipment)</span>
                          <span className="text-xs font-mono text-purple-300 font-bold">RoboCam Kit / Web Simulator</span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl p-3.5 text-center">
                        <p className="text-xs text-slate-300 leading-relaxed">
                          💡 <span className="font-bold text-white">ចំណាំ៖</span> សិស្សានុសិស្សអាចចាប់ផ្តើមរៀន និងធ្វើតេស្តសៀគ្វីក្នុង App RoboCam នេះដោយឥតគិតថ្លៃ និងមានសញ្ញាបត្របញ្ជាក់សមត្ថភាពផងដែរ!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
