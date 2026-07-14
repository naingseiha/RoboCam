"use client";

import React, { useState } from "react";
import { Send, School, User, Mail, Phone, MapPin, CheckCircle, Sparkles, ShieldCheck } from "lucide-react";
import { formatKhmerEnglish } from "@/utils/format";

export function PartnershipInquiryForm() {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    schoolName: "",
    contactName: "",
    role: "ប្រធានសាលា / នាយកសាលា",
    province: "ភ្នំពេញ",
    email: "",
    phone: "",
    requestType: "បង្កើតក្លឹប Robotics & STEM Lab ថ្មី",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center border border-emerald-500/40 max-w-2xl mx-auto flex flex-col items-center gap-4 bg-slate-950 shadow-2xl animate-[fadeIn_0.3s_ease-out]">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white">
          ការស្នើសុំកិច្ចសហការទទួលបានជោគជ័យ!
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
          សូមអរគុណដល់សាលា <span className="font-bold text-cyan-400">{formData.schoolName}</span>។ ក្រុមការងារបច្ចេកទេស និងគរុកោសល្យរបស់ RoboCam នឹងទាក់ទងតាមរយៈលេខទូរស័ព្ទ ឬអ៊ីមែលរបស់លោកអ្នកក្នុងរយៈពេល ២៤ ម៉ោង ដើម្បីពិភាក្សាលម្អិត!
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              schoolName: "",
              contactName: "",
              role: "ប្រធានសាលា / នាយកសាលា",
              province: "ភ្នំពេញ",
              email: "",
              phone: "",
              requestType: "បង្កើតក្លឹប Robotics & STEM Lab ថ្មី",
              message: "",
            });
          }}
          className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
        >
          ស្នើសុំសម្រាប់សាលាផ្សេងទៀត (New Inquiry)
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-2xl bg-slate-950/90 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="border-b border-white/10 pb-6 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>JOIN CAMBODIA STEM SCHOOL NETWORK</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-[1.55]">
          {formatKhmerEnglish("ទម្រង់ស្នើសុំកិច្ចសហការ និងបើកក្លឹប Robotics នៅសាលារបស់អ្នក")}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          បំពេញព័ត៌មានខាងក្រោម ដើម្បីទទួលបានការប្រឹក្សាយោបល់ កញ្ចប់ឧបករណ៍គំរូ និងការបណ្តុះបណ្តាលគ្រូបង្រៀនដោយឥតគិតថ្លៃ។
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* School Name */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <School className="w-3.5 h-3.5 text-cyan-400" />
              <span>ឈ្មោះសាលារៀន ឬស្ថាប័ន (School Name) *</span>
            </label>
            <input
              type="text"
              required
              placeholder="ឧទាហរណ៍៖ វិទ្យាល័យព្រះស៊ីសុវត្ថិ..."
              value={formData.schoolName}
              onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Province */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              <span>ខេត្ត / រាជធានី (Province / City) *</span>
            </label>
            <select
              value={formData.province}
              onChange={(e) => setFormData({ ...formData, province: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="ភ្នំពេញ">រាជធានីភ្នំពេញ (Phnom Penh)</option>
              <option value="សៀមរាប">ខេត្តសៀមរាប (Siem Reap)</option>
              <option value="បាត់ដំបង">ខេត្តបាត់ដំបង (Battambang)</option>
              <option value="កណ្តាល">ខេត្តកណ្តាល (Kandal)</option>
              <option value="កំពង់ចាម">ខេត្តកំពង់ចាម (Kampong Cham)</option>
              <option value="ផ្សេងៗ">ខេត្តផ្សេងៗទៀត</option>
            </select>
          </div>

          {/* Contact Person */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <User className="w-3.5 h-3.5 text-purple-400" />
              <span>ឈ្មោះអ្នកទំនាក់ទំនង (Contact Name) *</span>
            </label>
            <input
              type="text"
              required
              placeholder="ឧទាហរណ៍៖ លោកគ្រូ សុខ ផល្លា"
              value={formData.contactName}
              onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Role */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <span>តួនាទីក្នុងសាលា (Role)</span>
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="ប្រធានសាលា / នាយកសាលា">ប្រធានសាលា / នាយកសាលា (Principal)</option>
              <option value="លោកគ្រូ-អ្នកគ្រូ STEM">លោកគ្រូ-អ្នកគ្រូ STEM (STEM Teacher)</option>
              <option value="ប្រធានក្លឹប ឬសិស្សានុសិស្ស">ប្រធានក្លឹប ឬសិស្សានុសិស្ស (Student Club Lead)</option>
              <option value="ដៃគូឧបត្ថម្ភ / អង្គការ">ដៃគូឧបត្ថម្ភ / អង្គការ (Sponsor/NGO)</option>
            </select>
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>លេខទូរស័ព្ទទំនាក់ទំនង (Phone Number) *</span>
            </label>
            <input
              type="tel"
              required
              placeholder="012 345 678"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>អ៊ីមែល (Email Address)</span>
            </label>
            <input
              type="email"
              placeholder="school@example.edu.kh"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Request Type */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
            <span>ប្រភេទនៃការស្នើសុំសហការ (Collaboration Goal)</span>
          </label>
          <select
            value={formData.requestType}
            onChange={(e) => setFormData({ ...formData, requestType: e.target.value })}
            className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
          />
            <option value="បង្កើតក្លឹប Robotics & STEM Lab ថ្មី">ក. បង្កើតក្លឹប Robotics & STEM Lab ថ្មីប្រចាំសាលា</option>
            <option value="ស្នើសុំកញ្ចប់ Starter Kit & សៀវភៅ Guideline">ខ. ស្នើសុំកញ្ចប់ Starter Kit & សៀវភៅ Guideline សម្រាប់រៀន</option>
            <option value="ស្នើសុំគ្រូ RoboCam ទៅបណ្តុះបណ្តាល (Workshop)">គ. ស្នើសុំគ្រូបច្ចេកទេស RoboCam ទៅបណ្តុះបណ្តាលផ្ទាល់ (Workshop)</option>
            <option value="កិច្ចសហការស្រាវជ្រាវកម្រិតខ្ពស់ Humanoid R&D">ឃ. កិច្ចសហការស្រាវជ្រាវកម្រិតខ្ពស់ Humanoid R&D</option>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-300 font-mono">
            <span>សារបញ្ជាក់បន្ថែម ឬសំណួរផ្សេងៗ (Additional Notes)</span>
          </label>
          <textarea
            rows={3}
            placeholder="សូមប្រាប់យើងអំពីចំនួនសិស្ស និងគោលបំណងបន្ថែមរបស់សាលាលោកអ្នក..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
          />
        </div>

        {/* Submit CTA */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>ព័ត៌មានរបស់អ្នកត្រូវបានការពារសុវត្ថិភាព 100%</span>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 transition-transform hover:scale-105"
          >
            <Send className="w-4 h-4" />
            <span>បញ្ជូនសំណើសហការឥឡូវនេះ</span>
          </button>
        </div>
      </form>
    </div>
  );
}
