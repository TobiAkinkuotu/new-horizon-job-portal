"use client";

import {
  TrendingUp,
  ArrowUpRight,
  Users,
  Briefcase,
  Clock,
  Target,
  BarChart3,
  PieChart,
  ChevronDown,
  Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Analytics</h1>
          <p className="text-zinc-500 text-sm mt-1">Deep insights into your recruitment performance and hiring velocity.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-black/5 text-zinc-600 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm">
            <Calendar size={18} />
            Last 30 Days
            <ChevronDown size={14} />
          </button>
          <button className="px-5 py-2.5 bg-[#fbbe15] text-[#1a1a1a] rounded-xl font-bold hover:bg-[#e6ad00] transition-all shadow-lg">
            Download Report
          </button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Application Volume", val: "1,248", change: "+12.5%", icon: TrendingUp, color: "text-amber-500" },
          { label: "Interviews Scheduled", val: "156", change: "+8.2%", icon: Users, color: "text-blue-500" },
          { label: "Hiring Velocity", val: "18.2d", change: "-2.1", icon: Clock, color: "text-purple-500" },
          { label: "Offer Acceptance", val: "92%", change: "+5.4%", icon: Target, color: "text-emerald-500" }
        ].map((m, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={cn("p-2 rounded-xl bg-zinc-50", m.color)}>
                <m.icon size={20} />
              </div>
              <span className={cn(
                "text-[10px] font-black px-2 py-0.5 rounded-full",
                m.change.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-zinc-50 text-zinc-500"
              )}>
                {m.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{m.label}</p>
              <h3 className="text-2xl font-black text-[#1e293b] mt-1">{m.val}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Representation Placeholder 1 */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-black/5 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-black text-[#1e293b] tracking-tight">Hirring Funnel</h3>
              <p className="text-xs text-zinc-400 mt-1">Conversion rates through the recruitment stages</p>
            </div>
            <BarChart3 size={20} className="text-zinc-200" />
          </div>
          <div className="space-y-6">
            {[
              { stage: "Applied", count: 1248, percent: 100, color: "bg-[#fbbe15]" },
              { stage: "Screening", count: 482, percent: 38, color: "bg-amber-400" },
              { stage: "Interview", count: 156, percent: 12, color: "bg-amber-300" },
              { stage: "Offer", count: 18, percent: 1.4, color: "bg-amber-200" }
            ].map((s) => (
              <div key={s.stage} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#1e293b] uppercase tracking-widest">{s.stage}</span>
                  <span className="text-zinc-400">{s.count} Candidates ({s.percent}%)</span>
                </div>
                <div className="h-3 bg-zinc-50 rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all duration-1000", s.color)}
                    style={{ width: `${s.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Representation Placeholder 2 */}
        <div className="bg-[#1a1a1a] p-8 rounded-3xl shadow-xl text-white">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black tracking-tight">Source Distribution</h3>
            <PieChart size={20} className="text-zinc-700" />
          </div>
          <div className="space-y-4">
            {[
              { label: "New Horizon Portal", val: "64%", color: "bg-[#fbbe15]" },
              { label: "LinkedIn", val: "22%", color: "bg-blue-500" },
              { label: "Referrals", val: "12%", color: "bg-purple-500" },
              { label: "Other", val: "2%", color: "bg-zinc-700" }
            ].map((src) => (
              <div key={src.label} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", src.color)}></div>
                  <span className="text-[10px] font-bold uppercase text-zinc-400">{src.label}</span>
                </div>
                <span className="text-sm font-black">{src.val}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/5">
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 transition-all rounded-2xl text-[10px] font-bold uppercase tracking-widest text-zinc-300">
              View Detailed Breakdown
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
