"use client";

import React, { useState } from "react";
import { COURSES_DATA, Course } from "@/data/coursesData";
import { CoursePlayerModal } from "@/components/courses/CoursePlayerModal";
import { Play, Star, Users, Clock, BookOpen, Search, Filter, Sparkles, CheckCircle2 } from "lucide-react";

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(0);

  const filterCategories = [
    { id: "all", label: "ទាំងអស់ (All Courses)" },
    { id: "elementary", label: "បឋមសិក្សា (Elementary)" },
    { id: "middle", label: "មធ្យមសិក្សា (Middle School)" },
    { id: "high", label: "វិទ្យាល័យ (High School R&D)" },
    { id: "advanced", label: "Humanoid R&D Lab" },
  ];

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCat = selectedCategory === "all" || course.level === selectedCategory;
    const matchesSearch =
      course.titleKm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const openCourseLesson = (course: Course, lessonIdx: number = 0) => {
    setSelectedCourse(course);
    setActiveLessonIdx(lessonIdx);
  };

  return (
    <div className="min-h-screen py-10 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROBOCAM STEM ACADEMY & VIDEO LIBRARY</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            ថ្នាក់បង្រៀន និងវីដេអូមេរៀន <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              ចាប់ពីបឋមសិក្សា ដល់កម្រិតវិស្វកម្ម
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            រៀនបង្កើត Robot ជាមួយនឹងវីដេអូបង្រៀនជាភាសាខ្មែរ និងអង់គ្លេស មានភ្ជាប់កូដគំរូ និងប្លង់សៀគ្វីច្បាស់លាស់។
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="ស្វែងរកមេរៀន, ឈ្មោះគ្រូ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-white/15 rounded-2xl px-4 py-3 pl-10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-2.5 px-1.5 no-scrollbar">
        {filterCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCourses.length === 0 ? (
          <div className="col-span-2 text-center py-16 text-slate-500 text-sm glass-panel rounded-3xl border border-white/10">
            មិនមានមេរៀនស្របតាមការស្វែងរកទេ។ សូមសាកល្បងពាក្យគន្លឹះផ្សេង ឬជ្រើសរើសកម្រិតទាំងអស់!
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-cyan-500/50 flex flex-col justify-between gap-6 relative overflow-hidden group shadow-xl"
            >
              <div className="flex flex-col gap-4">
                {/* Top Badge & Rating */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-extrabold bg-cyan-500/15 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/30">
                    {course.levelBadge}
                  </span>
                  <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{course.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Course Title */}
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                    {course.titleKm}
                  </h3>
                  <span className="text-xs font-mono text-slate-400 mt-1 block">
                    {course.titleEn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {course.descriptionKm}
                </p>

                {/* Meta Stats */}
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-white/10 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-center">
                    <BookOpen className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{course.lessonsCount} មេរៀន</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{course.studentsCount} សិស្ស</span>
                  </div>
                </div>

                {/* Lesson Preview List */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1">
                    មេរៀនគំរូក្នុងវគ្គនេះ៖
                  </span>
                  {course.lessons.slice(0, 2).map((ls, idx) => (
                    <div
                      key={ls.id}
                      onClick={() => openCourseLesson(course, idx)}
                      className="p-2.5 rounded-xl bg-slate-900/80 border border-white/5 hover:border-cyan-500/30 flex items-center justify-between text-xs text-slate-300 cursor-pointer group/lesson transition-colors"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Play className="w-3.5 h-3.5 text-cyan-400 shrink-0 group-hover/lesson:fill-cyan-400" />
                        <span className="truncate group-hover/lesson:text-white">{ls.titleKm}</span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 shrink-0">{ls.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <div className="text-xs text-slate-400">
                  បង្រៀនដោយ៖ <span className="font-bold text-white">{course.instructor}</span>
                </div>
                <button
                  onClick={() => openCourseLesson(course, 0)}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 shrink-0 transition-transform group-hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>ចូលរៀនវគ្គនេះ</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Video Lesson Player Modal */}
      {selectedCourse && (
        <CoursePlayerModal
          course={selectedCourse}
          initialLessonIndex={activeLessonIdx}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}
