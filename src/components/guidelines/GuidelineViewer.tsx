"use client";

import React, { useState } from "react";
import { GuidelineBook, GuidelineChapter } from "@/data/guidelinesData";
import { BookOpen, CheckSquare, Square, Download, Share2, Terminal, ArrowLeft, CheckCircle2, Sliders, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface GuidelineViewerProps {
  book: GuidelineBook;
  onBack: () => void;
}

export function GuidelineViewer({ book, onBack }: GuidelineViewerProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

  const activeChapter: GuidelineChapter = book.chapters[activeChapterIdx] || book.chapters[0];

  const toggleChecklist = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
      {/* Top Nav Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 p-4 sm:p-5 rounded-2xl border border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">ថយក្រោយ</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {book.levelBadge}
              </span>
              <span className="text-xs font-mono text-slate-400 font-bold">• {book.pages} ទំព័រ (PAGES)</span>
            </div>
            <h2 className="text-base sm:text-xl font-extrabold text-white mt-1">
              {book.titleKm}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => alert("កំពុងទាញយកឯកសារ PDF... (Offline PDF Download Simulation Completed!)")}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Download className="w-4 h-4" />
            <span>ដោនឡូដ PDF (Offline)</span>
          </button>
        </div>
      </div>

      {/* Main E-Book Reader Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Table of Contents Sidebar (4 Cols) */}
        <div className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-white/10 flex flex-col gap-4">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              មាតិកាសៀវភៅ (TABLE OF CONTENTS):
            </h3>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {book.chapters.map((ch, idx) => {
              const isSelected = idx === activeChapterIdx;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? "bg-cyan-500/20 border-cyan-400 text-white shadow-md scale-[1.02]"
                      : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className={`w-6 h-6 rounded-lg text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected ? "bg-cyan-400 text-slate-950" : "bg-slate-800 text-slate-400"
                    }`}>
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold leading-snug">{ch.titleKm}</div>
                      <span className="text-[10px] font-mono text-slate-500 block mt-1">{ch.titleEn}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00F0FF] mt-1 shrink-0 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-white/5 mt-2">
            <span className="text-[11px] text-slate-400 font-medium block">
              រៀបចំដោយ៖ <span className="font-bold text-white">{book.author}</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
              រក្សាសិទ្ធិដោយ RoboCam Cambodia © {new Date().getFullYear()}
            </span>
          </div>
        </div>

        {/* Right Chapter Content Area (8 Cols) */}
        <div className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-10 border border-white/15 bg-slate-950/95 flex flex-col gap-8 shadow-2xl">
          {/* Chapter Header */}
          <div className="border-b border-white/10 pb-5">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">
              CHAPTER {activeChapterIdx + 1} OF {book.chapters.length}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1 leading-snug">
              {activeChapter.titleKm}
            </h3>
            <span className="text-xs font-mono text-slate-400 mt-1 block">
              {activeChapter.titleEn}
            </span>
          </div>

          {/* Text Paragraphs */}
          <div className="space-y-4">
            {activeChapter.contentKm.map((para, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Interactive Hardware Checklist Check-offs */}
          {activeChapter.checklist && (
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-cyan-500/30 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <CheckSquare className="w-4 h-4" />
                  បញ្ជីត្រួតពិនិត្យឧបករណ៍ (INTERACTIVE CHECKLIST):
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {Object.values(checkedItems).filter(Boolean).length} / {activeChapter.checklist.length} រួចរាល់
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeChapter.checklist.map((item, idx) => {
                  const isChecked = checkedItems[item] || false;
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleChecklist(item)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        isChecked
                          ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-200 shadow-sm"
                          : "bg-slate-950 border-white/10 text-slate-300 hover:border-white/30"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                      <span className={`text-xs font-medium ${isChecked ? "line-through text-slate-400" : ""}`}>
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Schematic Pinout Table */}
          {activeChapter.schematicPinout && (
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-purple-500/30 flex flex-col gap-4">
              <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-purple-300 uppercase tracking-wider flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-purple-400" />
                  តារាង Pinout តភ្ជាប់សៀគ្វី (PIN WIRING TABLE):
                </span>
                <span className="text-[10px] font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-bold">
                  ARDUINO UNO R3
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="py-2.5 px-3">ជើង Arduino Pin</th>
                      <th className="py-2.5 px-3">ភ្ជាប់ទៅកាន់ Component</th>
                      <th className="py-2.5 px-3">មុខងារ / សម្គាល់</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300">
                    {activeChapter.schematicPinout.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-3 font-bold text-cyan-400 whitespace-nowrap">{row.pin}</td>
                        <td className="py-3 px-3 font-bold text-purple-300 whitespace-nowrap">{row.component}</td>
                        <td className="py-3 px-3 text-slate-400">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bottom Action Trigger */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ពិនិត្យ និងយល់ព្រមដោយក្រុមការងារវិស្វកម្ម RoboCam</span>
            </div>
            <Link
              href="/simulator"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <Terminal className="w-4 h-4" />
              <span>សាកល្បងសៀគ្វីនេះក្នុង Simulator</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
