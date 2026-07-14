"use client";

import React, { useState } from "react";
import { Course, Lesson } from "@/data/coursesData";
import { X, Play, CheckCircle, FileCode, BookOpen, Download, Share2, Sparkles, Terminal } from "lucide-react";
import Link from "next/link";

interface CoursePlayerModalProps {
  course: Course;
  initialLessonIndex: number;
  onClose: () => void;
}

export function CoursePlayerModal({ course, initialLessonIndex, onClose }: CoursePlayerModalProps) {
  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(initialLessonIndex);
  const [activeTab, setActiveTab] = useState<"summary" | "code" | "schematic">("summary");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeLesson = course.lessons[activeLessonIdx] || course.lessons[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-2 sm:p-6 overflow-y-auto animate-[fadeIn_0.2s_ease-out]">
      <div className="relative w-full max-w-5xl glass-panel border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl bg-slate-950 flex flex-col max-h-[92vh]">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/90">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 px-2.5 py-1 rounded border border-cyan-500/30 shrink-0">
              {course.levelBadge}
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
              {course.titleKm}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          {/* Video Player & Notes (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
            {/* Simulated Video Viewport */}
            <div className="relative aspect-video w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col items-center justify-center group overflow-hidden border-b border-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.12)_0%,transparent_70%)] pointer-events-none" />

              {/* Holographic Watermark */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-slate-300">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>ROBOCAM ACADEMY STREAM • HD 1080P</span>
              </div>

              {/* Center Play Button Toggle */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 flex items-center justify-center shadow-[0_0_35px_rgba(0,240,255,0.5)] group-hover:scale-110 transition-all duration-300"
              >
                <Play className={`w-10 h-10 fill-current ml-1 ${isPlaying ? "animate-pulse" : ""}`} />
              </button>

              <div className="z-10 mt-4 text-center px-6">
                <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {activeLesson.titleKm}
                </h4>
                <span className="text-xs font-mono text-cyan-400 mt-1 block">
                  {activeLesson.titleEn} ({activeLesson.duration})
                </span>
              </div>

              {/* Bottom Video Progress Bar Simulation */}
              <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 p-3 flex items-center justify-between gap-3 text-xs font-mono">
                <span className="text-cyan-400">04:15 / {activeLesson.duration}</span>
                <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden cursor-pointer">
                  <div className="h-full w-1/3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_8px_#00F0FF]" />
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">CC ខ្មែរ</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">1080p</span>
                </div>
              </div>
            </div>

            {/* Lesson Tabs & Summary Area */}
            <div className="p-6 flex-1 flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <button
                  onClick={() => setActiveTab("summary")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "summary"
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>ខ្លឹមសារសង្ខេប (Summary)</span>
                </button>
                <button
                  onClick={() => setActiveTab("code")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "code"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>កូដគំរូ (Code Snippets)</span>
                </button>
                <button
                  onClick={() => setActiveTab("schematic")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeTab === "schematic"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>អនុវត្តលើ Simulator</span>
                </button>
              </div>

              {activeTab === "summary" && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeLesson.summaryKm}
                  </p>
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-300">គ្រូបង្គោល៖ {course.instructor}</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">ទទួលស្គាល់ដោយ RoboCam Education Council</p>
                    </div>
                    <button className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-cyan-400 flex items-center gap-1.5 transition-colors">
                      <Download className="w-3.5 h-3.5" />
                      <span>ដោនឡូដ PDF Note</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "code" && (
                <div className="space-y-3">
                  {activeLesson.codeSnippet ? (
                    <div className="bg-slate-900 p-4 rounded-2xl font-mono text-xs text-slate-300 border border-white/10 overflow-x-auto shadow-inner">
                      <pre>{activeLesson.codeSnippet}</pre>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400 p-4 rounded-2xl bg-slate-900/60 border border-white/5">
                      មេរៀននេះផ្តោតលើទ្រឹស្តីមូលដ្ឋាន និងការរៀបចំគ្រឿងសៀគ្វី។ សូមពិនិត្យមើលកូដនៅក្នុងមេរៀនបន្ទាប់ ឬបើក Simulator!
                    </div>
                  )}
                </div>
              )}

              {activeTab === "schematic" && (
                <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span>ពិសោធន៍មេរៀននេះលើ Web Simulator</span>
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      អ្នកអាចសាកល្បងផ្គុំសៀគ្វី និងសរសេរកូដតាមមេរៀននេះក្នុង Sandbox ដោយផ្ទាល់!
                    </p>
                  </div>
                  <Link
                    href="/simulator"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-lg"
                  >
                    បើក Simulator ឥឡូវនេះ
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Chapter Playlist Sidebar (4 Cols) */}
          <div className="lg:col-span-4 bg-slate-900/80 p-6 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-4 border-b border-white/10 pb-3">
                បញ្ជីមេរៀនក្នុងវគ្គនេះ ({course.lessons.length} LESSONS)
              </h4>
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {course.lessons.map((ls, idx) => {
                  const isCurrent = idx === activeLessonIdx;
                  return (
                    <button
                      key={ls.id}
                      onClick={() => setActiveLessonIdx(idx)}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                        isCurrent
                          ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-400 text-white shadow-md scale-[1.01]"
                          : "bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-6 h-6 rounded-lg text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5 ${
                          isCurrent ? "bg-cyan-400 text-slate-950" : "bg-slate-800 text-slate-400"
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <h5 className="text-xs font-bold leading-snug">{ls.titleKm}</h5>
                          <span className="text-[10px] font-mono text-slate-500 block mt-1">{ls.duration} • Video Lesson</span>
                        </div>
                      </div>
                      {isCurrent && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00F0FF] mt-1 shrink-0 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
              >
                ត្រឡប់ទៅតារាងវគ្គសិក្សា
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
