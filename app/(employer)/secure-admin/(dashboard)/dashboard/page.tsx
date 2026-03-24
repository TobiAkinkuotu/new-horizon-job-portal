"use client";

import { Briefcase, Users, FileEdit, TrendingUp, Search, Bell, Settings } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Job Postings", value: "124", change: "+12%", icon: Briefcase, color: "text-blue-600" },
  { label: "Active Applications", value: "1,240", change: "+18%", icon: FileEdit, color: "text-amber-600" },
  { label: "New Candidates", value: "482", change: "+5%", icon: Users, color: "text-emerald-600" },
  { label: "Placement Rate", value: "64%", change: "+2%", icon: TrendingUp, color: "text-indigo-600" },
];

const recentApplications = [
  { id: "APP-001", name: "John Doe", role: "Sr. Frontend Developer", status: "In Review", date: "2 hours ago", avatar: "/images/avatar_male.png" },
  { id: "APP-002", name: "Jane Smith", role: "Product Manager", status: "Interviewing", date: "5 hours ago", avatar: "/images/avatar_male.png" },
  { id: "APP-003", name: "Robert Wilson", role: "UX Designer", status: "Pending", date: "Yesterday", avatar: "/images/avatar_male.png" },
  { id: "APP-004", name: "Sarah Parker", role: "Backend Engineer", status: "Offered", date: "2 days ago", avatar: "/images/avatar_male.png" },
];

export default function DashboardPage() {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("nh_applications");
    if (stored) {
      setApps(JSON.parse(stored).slice(0, 5)); // Show latest 5
    } else {
      setApps(recentApplications); // Fallback to mock
    }
  }, []);

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome back, here's what's happening with your job portal today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
            Post a New Job
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-stats gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-xl bg-opacity-10", stat.color.replace('text', 'bg'))}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900">Recent Applications</h2>
            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">Candidate</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border border-black/5 bg-gray-100 flex items-center justify-center overflow-hidden">
                          <Image src={app.avatar} alt={app.name} width={32} height={32} className="object-cover" />
                        </div>
                        <span className="font-semibold text-gray-900">{app.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{app.role}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-semibold",
                        app.status === "In Review" ? "bg-blue-50 text-blue-700" :
                          app.status === "Interviewing" ? "bg-amber-50 text-amber-700" :
                            app.status === "Offered" ? "bg-emerald-50 text-emerald-700" :
                              "bg-gray-50 text-gray-700"
                      )}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Overview with SVG Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Performance Overview</h2>
              <p className="text-xs text-gray-500">Applicant and view trends over the last 7 days</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(251,190,21,0.5)]"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Views</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Apps</span>
              </div>
            </div>
          </div>

          <div className="relative h-48 w-full group">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 700 150">
              <defs>
                <linearGradient id="chart-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid */}
              {[0, 37.5, 75, 112.5, 150].map(y => (
                <line key={y} x1="0" y1={y} x2="700" y2={y} stroke="#f1f1f1" strokeWidth="1" />
              ))}

              {/* Area */}
              <path
                d="M0,110 L100,80 L200,95 L300,45 L400,60 L500,20 L600,40 L700,10 L700,150 L0,150 Z"
                fill="url(#chart-grad)"
                className="transition-all duration-1000"
              />

              {/* Main Line */}
              <path
                d="M0,110 L100,80 L200,95 L300,45 L400,60 L500,20 L600,40 L700,10"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-sm"
              />

              {/* Points */}
              {[
                { x: 0, y: 110 }, { x: 100, y: 80 }, { x: 200, y: 95 }, { x: 300, y: 45 },
                { x: 400, y: 60 }, { x: 500, y: 20 }, { x: 600, y: 40 }, { x: 700, y: 10 }
              ].map((p, i) => (
                <circle
                  key={i} cx={p.x} cy={p.y} r="4"
                  className="fill-primary stroke-white stroke-2 hover:r-6 transition-all cursor-pointer"
                />
              ))}
            </svg>
            <div className="flex justify-between mt-6">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                <span key={d} className="text-[10px] font-bold text-gray-400">{d}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Recruitment Velocity / Stats Card */}
        <div className="bg-[#1e293b] rounded-2xl border border-gray-100 shadow-xl p-6 space-y-6 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-all"></div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Recruitment Velocity</h2>
            <TrendingUp size={20} className="text-primary" />
          </div>
          <div className="space-y-6">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">Avg. Time to Hire</p>
              <div className="flex items-end gap-2 mt-1">
                <p className="text-3xl font-bold">12.5</p>
                <p className="text-xs text-primary font-bold mb-1.5">DAYS</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase mb-1.5">
                  <span className="text-gray-400">Screening</span>
                  <span className="text-primary">78%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[78%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase mb-1.5">
                  <span className="text-gray-400">Interviewing</span>
                  <span className="text-blue-400">45%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full w-[45%]"></div>
                </div>
              </div>
            </div>
          </div>
          <button className="w-full py-2.5 bg-primary text-[#1a1a1a] font-bold rounded-xl text-xs hover:bg-primary/90 transition-all shadow-lg shadow-primary/10">
            View Analytics Detail
          </button>
        </div>
      </div>
    </div>
  );
}
