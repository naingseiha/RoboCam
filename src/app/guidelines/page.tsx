"use client";

import React, { useState } from "react";
import { GUIDELINES_DATA, GuidelineBook } from "@/data/guidelinesData";
import { GuidelineViewer } from "@/components/guidelines/GuidelineViewer";
import { BookOpen, Search, Sparkles, ArrowRight, FileText, Download, CheckSquare } from "lucide-react";

export default function GuidelinesPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeBook, setActiveBook] = useState<GuidelineBook | null>(null);

  const topics = [
    { id: "all", label: "សៀវភៅទាំងអស់ (All Guides)" },
    { id: "starter", label: "Starter Kit Level 1" },
    { id: "arduino", label: "Arduino C++ & Sensors" },
    { id: "humanoid", label: "Humanoid R&D Whitepaper" },
  ];

  const filteredBooks = GUIDELINES_DATA.filter((book) => {
    const matchesTopic = selectedTopic === "all" || book.topic === selectedTopic;
    const matchesSearch =
      book.titleKm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  if (activeBook) {
    return (
      <div className="min-h-screen py-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <GuidelineViewer book={activeBook} onBack={() => setActiveBook(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROBOCAM GUIDELINES & TECHNICAL BLUEPRINTS</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.55]">
            សៀវភៅ <span className="font-sans font-bold tracking-normal">Guideline</span> & ឯកសារប្លង់ <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              សម្រាប់រៀន និងបង្កើតសៀគ្វីដោយខ្លួនឯង
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            អានសៀវភៅបច្ចេកទេសជាភាសាខ្មែរ និងអង់គ្លេស មានភ្ជាប់តារាង Pinout ប្លង់តភ្ជាប់ និង Interactive Checklist។
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="ស្វែងរកសៀវភៅ, ប្រធានបទ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-white/15 rounded-2xl px-4 py-3 pl-10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>
      </div>

      {/* Topic Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-2.5 px-1.5 no-scrollbar">
        {topics.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedTopic(t.id)}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
              selectedTopic === t.id
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredBooks.length === 0 ? (
          <div className="col-span-3 text-center py-16 text-slate-500 text-sm glass-panel rounded-3xl border border-white/10">
            មិនមានសៀវភៅស្របតាមការស្វែងរកទេ។
          </div>
        ) : (
          filteredBooks.map((book) => (
            <div
              key={book.id}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-cyan-500/50 flex flex-col justify-between gap-6 relative overflow-hidden group shadow-xl"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-extrabold bg-cyan-500/15 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/30">
                    {book.levelBadge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{book.pages} PAGES</span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                    {book.titleKm}
                  </h3>
                  <span className="text-xs font-mono text-slate-400 mt-1 block">
                    {book.titleEn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {book.summaryKm}
                </p>

                <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{book.chapters.length} ជំពូក</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Checklist & Wiring</span>
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="text-[11px] text-slate-400 truncate pr-2">
                  <span className="block text-[10px] text-slate-500">អ្នកនិពន្ធ៖</span>
                  <span className="font-bold text-white truncate">{book.author}</span>
                </div>
                <button
                  onClick={() => setActiveBook(book)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shrink-0 transition-transform group-hover:scale-105"
                >
                  <BookOpen className="w-3.5 h-3.5 fill-current" />
                  <span>អានសៀវភៅ</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
