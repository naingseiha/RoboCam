"use client";

import React, { useState } from "react";
import { SCHOOLS_DATA, PartnerSchool } from "@/data/schoolsData";
import { MapPin, School, Users, Calendar, Search } from "lucide-react";

export function SchoolNetworkMap() {
  const [selectedProvince, setSelectedProvince] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const provinces = [
    { id: "all", label: "ទូទាំងប្រទេស" },
    { id: "phnom-penh", label: "រាជធានីភ្នំពេញ" },
    { id: "siem-reap", label: "ខេត្តសៀមរាប" },
    { id: "battambang", label: "ខេត្តបាត់ដំបង" },
    { id: "kandal", label: "ខេត្តកណ្តាល" },
    { id: "kampong-cham", label: "ខេត្តកំពង់ចាម" },
  ];

  const filteredSchools = SCHOOLS_DATA.filter((sch) => {
    const matchesProv = selectedProvince === "all" || sch.province === selectedProvince;
    const matchesSearch =
      sch.nameKm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sch.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sch.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProv && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6 font-battambang">
      {/* Clean, minimalist search & category selector layout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        {/* Flat Text Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {provinces.map((prov) => {
            const isActive = selectedProvince === prov.id;
            return (
              <button
                key={prov.id}
                onClick={() => setSelectedProvince(prov.id)}
                className={`px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all rounded-lg ${
                  isActive
                    ? "bg-slate-900 text-cyan-400 border border-cyan-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {prov.label}
              </button>
            );
          })}
        </div>

        {/* Flat Search Box */}
        <div className="relative w-full md:w-64 shrink-0">
          <input
            type="text"
            placeholder="ស្វែងរកសាលា..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Grid of Partner Schools */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchools.length === 0 ? (
          <div className="col-span-3 text-center py-16 text-slate-500 text-xs rounded-2xl border border-dashed border-white/5">
            មិនមានសាលាស្របតាមការស្វែងរកទេ។
          </div>
        ) : (
          filteredSchools.map((school) => (
            <div
              key={school.id}
              className="rounded-2xl p-5 border border-white/5 bg-slate-950/60 hover:bg-slate-950 flex flex-col justify-between gap-4 transition-all duration-300 shadow-sm"
            >
              <div className="flex flex-col gap-3">
                {/* Badge row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/10">
                    {school.labStatus}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{school.joinedYear}</span>
                  </span>
                </div>

                {/* School Name */}
                <div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {school.nameKm}
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500 block mt-0.5">
                    {school.nameEn}
                  </span>
                </div>

                {/* Location Pin */}
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-white/5 px-2 py-1 rounded-lg w-fit">
                  <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span className="font-semibold">{school.provinceLabel}</span>
                </div>

                {/* Description */}
                <p className="text-[11px] text-slate-400 leading-relaxed pt-0.5">
                  {school.descriptionKm}
                </p>
              </div>

              {/* Contact and Student count */}
              <div className="pt-3 border-t border-white/5 flex flex-col gap-1.5 text-[11px] font-mono text-slate-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-slate-500" />
                    <span>សិស្សសរុប៖</span>
                  </span>
                  <span className="font-bold text-slate-300">{school.activeStudents}+ នាក់</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <School className="w-3 h-3 text-slate-500" />
                    <span>ប្រធាន៖</span>
                  </span>
                  <span className="font-bold text-slate-300 truncate max-w-[140px]">
                    {school.contactPerson.replace(/\(.*\)/, "")}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
