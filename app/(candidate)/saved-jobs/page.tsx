"use client";

import { useState, useEffect } from "react";
import {
    Bookmark,
    Briefcase,
    MapPin,
    Search,
    ChevronRight,
    Trash2,
    Calendar,
    Settings,
    User
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthContext";

// Simulated job metadata (in a real app, this would be fetched from internal DB)
const ALL_JOBS = [
    {
        id: "1",
        title: "Senior Frontend Engineer",
        company: "TechFlow Systems",
        logo: "/images/techflow_logo.png",
        location: "Lagos, Nigeria (Remote)",
        type: "Full-time",
        postedAt: "2 hours ago",
    },
    {
        id: "2",
        title: "Product Designer (UI/UX)",
        company: "Creative Pulse",
        logo: "/images/creative_pulse_logo.png",
        location: "Abuja, Nigeria",
        type: "Contract",
        postedAt: "5 hours ago",
    },
    {
        id: "3",
        title: "Backend Developer (Node.js)",
        company: "Global Soft",
        logo: "/images/global_soft_logo.png",
        location: "Enugu, Nigeria",
        type: "Full-time",
        postedAt: "1 day ago",
    },
    {
        id: "4",
        title: "Mobile App Developer (Flutter)",
        company: "AppWay",
        logo: "/images/appway_logo.png",
        location: "Remote",
        type: "Full-time",
        postedAt: "3 days ago",
    }
];

export default function SavedJobsPage() {
    const { user, toggleSaveJob } = useAuth();

    const savedJobs = ALL_JOBS.filter(job => user?.savedJobs.includes(job.id));

    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-6 pb-10">
            <div className="max-w-[1128px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Drawer */}
                <aside className="lg:col-span-3 space-y-4">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
                        <div className="p-4 border-b border-black/5">
                            <h3 className="font-bold text-[#1e293b]">Manage my items</h3>
                        </div>
                        <div className="p-2">
                            <Link href="/my-applications" className="flex items-center justify-between p-3 hover:bg-black/5 rounded-lg transition-colors group">
                                <div className="flex items-center gap-3 text-zinc-600 group-hover:text-primary">
                                    <Briefcase size={18} />
                                    <span className="text-sm font-medium">My Applications</span>
                                </div>
                                <span className="text-xs font-bold text-zinc-400">{user?.appliedJobs.length || 0}</span>
                            </Link>
                            <Link href="/saved-jobs" className="flex items-center justify-between p-3 bg-primary/10 rounded-lg transition-colors group">
                                <div className="flex items-center gap-3 text-primary">
                                    <Bookmark size={18} className="fill-primary" />
                                    <span className="text-sm font-bold">Saved Jobs</span>
                                </div>
                                <span className="text-xs font-bold text-primary">{user?.savedJobs.length || 0}</span>
                            </Link>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="lg:col-span-9">
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
                        <div className="p-6 border-b border-black/5 flex items-center justify-between bg-white sticky top-0 z-10">
                            <div>
                                <h1 className="text-xl font-bold text-[#1e293b]">Saved Jobs</h1>
                                <p className="text-xs text-zinc-500 mt-1">Found {savedJobs.length} bookmarked opportunities</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-black/5 rounded-full text-zinc-500">
                                    <Search size={20} />
                                </button>
                                <button className="p-2 hover:bg-black/5 rounded-full text-zinc-500">
                                    <Settings size={20} />
                                </button>
                            </div>
                        </div>

                        {savedJobs.length === 0 ? (
                            <div className="p-20 text-center">
                                <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Bookmark size={32} className="text-zinc-200" />
                                </div>
                                <h3 className="text-lg font-bold text-[#1e293b]">No saved jobs yet</h3>
                                <p className="text-sm text-zinc-500 mt-2 max-w-sm mx-auto">
                                    Start browsing the feed and save interesting positions to keep track of them here.
                                </p>
                                <Link href="/jobs" className="mt-6 inline-block px-8 py-2 bg-primary text-[#1a1a1a] font-bold rounded-full hover:bg-primary/90 transition-all">
                                    Find Jobs
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-black/5">
                                {savedJobs.map((job) => (
                                    <div key={job.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-primary/[0.01] transition-colors">
                                        <div className="flex gap-4">
                                            <div className="w-14 h-14 rounded-lg border border-black/5 flex items-center justify-center bg-white shadow-sm flex-shrink-0">
                                                <Image src={job.logo} alt={job.company} width={40} height={40} className="object-contain" />
                                            </div>
                                            <div>
                                                <Link href={`/jobs?id=${job.id}`} className="font-bold text-lg text-[#1e293b] hover:text-primary hover:underline transition-colors block">
                                                    {job.title}
                                                </Link>
                                                <p className="text-sm text-[#1e293b] mt-0.5">{job.company}</p>
                                                <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                                                    <MapPin size={12} /> {job.location}
                                                </p>
                                                <p className="text-[10px] text-zinc-400 mt-2 font-medium flex items-center gap-1">
                                                    <Calendar size={10} /> Saved on {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Link
                                                href={`/jobs?id=${job.id}`}
                                                className="px-6 py-2 bg-primary text-[#1a1a1a] text-xs font-bold rounded-full hover:bg-primary/90 transition-all shadow-sm"
                                            >
                                                Apply Now
                                            </Link>
                                            <button
                                                onClick={() => toggleSaveJob(job.id)}
                                                className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                                title="Remove bookmark"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
