"use client";

import React from "react";
import Link from "next/link";
import { Cpu } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#070A13] border-t border-white/5 pt-16 pb-24 lg:pb-12 px-4 md:px-8 font-battambang">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Main Grid Directory */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Column 1: Brand & Purpose */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 flex flex-col gap-4 pr-0 lg:pr-8">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-slate-950 shadow-sm">
                <Cpu className="w-4.5 h-4.5 text-slate-950" />
              </div>
              <span className="font-koulen text-lg tracking-wide text-white">
                RoboCam Cambodia
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              ក្រុមស្រាវជ្រាវ និងបណ្តុះបណ្តាលបច្ចេកវិទ្យាមនុស្សយន្តកម្ពុជា។ ពួកយើងប្តេជ្ញាបង្កើតកម្មវិធីសិក្សា STEM, ពិសោធន៍ជាក់ស្តែង, និងកិច្ចសហការដើម្បីអនាគតបច្ចេកវិទ្យាកម្ពុជា។
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-slate-200 tracking-wider">
              មន្ទីរពិសោធន៍ & ការរៀន
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-slate-400">
              <li>
                <Link href="/simulator" className="hover:text-white hover:underline transition-all">
                  Simulator ពិសោធន៍
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white hover:underline transition-all">
                  ថ្នាក់វីដេអូ STEM
                </Link>
              </li>
              <li>
                <Link href="/guidelines" className="hover:text-white hover:underline transition-all">
                  សៀវភៅ Guideline
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white hover:underline transition-all">
                  បណ្តាញសាលាសហការ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Levels */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-slate-200 tracking-wider">
              កម្រិតសិក្សា (STEM)
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-slate-400">
              <li>
                <span className="hover:text-slate-300">កម្រិតបឋមសិក្សា (L1)</span>
              </li>
              <li>
                <span className="hover:text-slate-300">កម្រិតមធ្យមសិក្សា (L2)</span>
              </li>
              <li>
                <span className="hover:text-slate-300">កម្រិតវិទ្យាល័យ (L3)</span>
              </li>
              <li>
                <span className="hover:text-slate-300">Humanoid R&D Lab</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-slate-200 tracking-wider">
              សហការ & ទាក់ទង
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-slate-400">
              <li>
                <span className="hover:text-slate-300">research@robocam.org.kh</span>
              </li>
              <li>
                <span className="hover:text-slate-300">+855 (0) 12 345 678</span>
              </li>
              <li>
                <Link href="/partners?tab=inquiry" className="hover:text-white hover:underline transition-all">
                  ស្នើសុំបង្កើតក្លឹប STEM
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Apple Style Legal & Bottom Row */}
        <div className="border-t border-white/5 pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] text-slate-500 leading-relaxed">
          <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
            <span>
              រក្សាសិទ្ធិគ្រប់យ៉ាង © {new Date().getFullYear()} RoboCam (Robot Cambodia).
            </span>
            <div className="flex items-center gap-2.5 text-slate-400">
              <Link href="/privacy" className="hover:underline hover:text-slate-300">គោលការណ៍ឯកជនភាព</Link>
              <span>|</span>
              <Link href="/terms" className="hover:underline hover:text-slate-300">លក្ខខណ្ឌប្រើប្រាស់</Link>
              <span>|</span>
              <Link href="/partners" className="hover:underline hover:text-slate-300">ផែនទីគេហទំព័រ</Link>
            </div>
          </div>
          <div className="text-slate-600 font-mono text-[10px]">
            RoboCam STEM System Platform v2.0
          </div>
        </div>
      </div>
    </footer>
  );
}
