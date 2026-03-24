"use client";

import {
    Calendar,
    Clock,
    Video,
    User,
    MoreVertical,
    Plus,
    Search,
    ChevronLeft,
    ChevronRight,
    MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const INTERVIEWS = [
    { id: "INT-001", candidate: "Jane Smith", role: "Product Designer", time: "10:00 AM - 11:00 AM", date: "Tomorrow, Oct 28", type: "Video Call", status: "Upcoming", avatar: "/images/avatar_male.png" },
    { id: "INT-002", candidate: "John Doe", role: "Sr. Frontend Developer", time: "02:30 PM - 03:30 PM", date: "Tomorrow, Oct 28", type: "Technical Interview", status: "Urgent", avatar: "/images/avatar_male.png" },
    { id: "INT-003", candidate: "Michael Chen", role: "Backend Engineer", time: "09:00 AM - 09:45 AM", date: "Oct 29, 2025", type: "Culture Fit", status: "Upcoming", avatar: "/images/avatar_male.png" },
];

export default function InterviewsPage() {
    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Interviews</h1>
                    <p className="text-zinc-500 text-sm mt-1">Schedule and manage your recruitment pipeline meetings.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95">
                    <Plus size={20} />
                    Schedule Interview
                </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Calendar Sidebar Placeholder */}
                <div className="xl:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-[#1e293b]">October 2025</h3>
                            <div className="flex gap-2">
                                <button className="p-1.5 hover:bg-zinc-50 rounded-lg text-zinc-400"><ChevronLeft size={16} /></button>
                                <button className="p-1.5 hover:bg-zinc-50 rounded-lg text-zinc-400"><ChevronRight size={16} /></button>
                            </div>
                        </div>
                        <div className="grid grid-cols-7 gap-2 text-center mb-4">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                                <span key={d} className="text-[10px] font-black text-zinc-400 uppercase">{d}</span>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium">
                            {Array.from({ length: 31 }).map((_, i) => (
                                <div key={i} className={cn(
                                    "p-2 rounded-lg cursor-pointer transition-all",
                                    i + 1 === 27 ? "bg-[#fbbe15] text-[#1a1a1a] font-bold shadow-md shadow-amber-500/20" : "text-[#1e293b] hover:bg-zinc-50"
                                )}>
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#1a1a1a] p-6 rounded-3xl shadow-xl text-white">
                        <h3 className="font-bold mb-4">Daily Focus</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-white/10 rounded-xl"><Clock size={16} className="text-amber-500" /></div>
                                <div>
                                    <p className="text-xs font-bold">Total Time</p>
                                    <p className="text-lg font-black tracking-tight">4.5 Hours</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-white/10 rounded-xl"><User size={16} className="text-blue-500" /></div>
                                <div>
                                    <p className="text-xs font-bold">Total Candidates</p>
                                    <p className="text-lg font-black tracking-tight">6 Persons</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Schedule */}
                <div className="xl:col-span-8 space-y-4">
                    <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                            <input
                                className="w-full pl-10 pr-4 py-2 bg-zinc-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-amber-500/10"
                                placeholder="Find an interview..."
                            />
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-zinc-400 ml-4">
                            <span className="text-[#fbbe15]">Today</span>
                            <span>This Week</span>
                            <span>Pending</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {INTERVIEWS.map((int) => (
                            <div key={int.id} className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                                <div className="flex gap-5">
                                    <div className="w-14 h-14 rounded-2xl border border-black/10 bg-zinc-50 flex items-center justify-center p-1 overflow-hidden">
                                        <Image src={int.avatar} alt={int.candidate} width={56} height={56} className="object-cover rounded-xl" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-[#1e293b] group-hover:text-amber-600 transition-colors">{int.candidate}</h3>
                                        <p className="text-sm font-medium text-zinc-500">{int.role}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 bg-zinc-50 px-2 py-1 rounded-lg">
                                                <Calendar size={12} className="text-zinc-300" /> {int.date}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 bg-zinc-50 px-2 py-1 rounded-lg">
                                                <Clock size={12} className="text-zinc-300" /> {int.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="text-right hidden md:block mr-4">
                                        <span className={cn(
                                            "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border shadow-sm",
                                            int.status === "Urgent" ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                                        )}>
                                            {int.status}
                                        </span>
                                        <p className="text-[10px] text-zinc-400 font-bold mt-1 uppercase tracking-widest">{int.type}</p>
                                    </div>
                                    <button
                                        onClick={() => alert(`Launching New Horizon Secure Video for ${int.candidate}...`)}
                                        className="flex-1 md:flex-none px-6 py-2.5 bg-[#fbbe15] text-[#1a1a1a] text-xs font-bold rounded-xl hover:bg-[#e6ad00] shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
                                    >
                                        <Video size={16} />
                                        Join Meeting
                                    </button>
                                    <button className="p-2 text-zinc-400 hover:text-[#1e293b] transition-all">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
