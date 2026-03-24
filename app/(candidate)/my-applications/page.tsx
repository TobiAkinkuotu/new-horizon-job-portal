"use client";

import { useState, useEffect } from "react";
import {
    Briefcase,
    Bookmark,
    MapPin,
    Search,
    ChevronRight,
    XCircle,
    CheckCircle2,
    Clock,
    AlertCircle,
    ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthContext";

// Status styles mapping
const statusConfig: Record<string, { bg: string, text: string, icon: any }> = {
    "In Review": { bg: "bg-blue-100", text: "text-blue-700", icon: <Clock size={14} /> },
    "Interviewing": { bg: "bg-purple-100", text: "text-purple-700", icon: <CheckCircle2 size={14} /> },
    "Offered": { bg: "bg-green-100", text: "text-green-700", icon: <CheckCircle2 size={14} /> },
    "Closed": { bg: "bg-zinc-100", text: "text-zinc-600", icon: <AlertCircle size={14} /> }
};

export default function MyApplicationsPage() {
    const { user, withdrawApplication } = useAuth();
    const [applications, setApplications] = useState<any[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem("nh_applications");
        if (stored && user) {
            const all = JSON.parse(stored);
            setApplications(all.filter((a: any) => a.candidateId === user.id));
        }
    }, [user]);

    const handleWithdraw = (jobId: string) => {
        if (confirm("Are you sure you want to withdraw this application? This action cannot be undone.")) {
            withdrawApplication(jobId);
            setApplications(prev => prev.filter(a => a.jobId !== jobId));
        }
    };

    return (
        <div className="min-h-screen bg-[#f3f2ef] pb-10">
            <div className="max-w-[1128px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Drawer */}
                <aside className="lg:col-span-3 space-y-4">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
                        <div className="p-4 border-b border-black/5">
                            <h3 className="font-bold text-[#1e293b]">Manage my items</h3>
                        </div>
                        <div className="p-2">
                            <Link href="/my-applications" className="flex items-center justify-between p-3 bg-primary/10 rounded-lg transition-colors group">
                                <div className="flex items-center gap-3 text-primary">
                                    <Briefcase size={18} />
                                    <span className="text-sm font-bold">My Applications</span>
                                </div>
                                <span className="text-xs font-bold text-primary">{applications.length}</span>
                            </Link>
                            <Link href="/saved-jobs" className="flex items-center justify-between p-3 hover:bg-black/5 rounded-lg transition-colors group">
                                <div className="flex items-center gap-3 text-zinc-600 group-hover:text-primary">
                                    <Bookmark size={18} />
                                    <span className="text-sm font-medium">Saved Jobs</span>
                                </div>
                                <span className="text-xs font-bold text-zinc-400">{user?.savedJobs.length || 0}</span>
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-sm border border-black/5">
                        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Application Insights</h3>
                        <div className="space-y-4">
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded bg-green-50 flex items-center justify-center flex-shrink-0">
                                    <CheckCircle2 size={16} className="text-green-600" />
                                </div>
                                <p className="text-[11px] text-zinc-600">You are in the <span className="font-bold">top 10%</span> of applicants for most of your roles.</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="lg:col-span-9">
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
                        <div className="p-6 border-b border-black/5">
                            <h1 className="text-xl font-bold text-[#1e293b]">My Applications</h1>
                            <p className="text-xs text-zinc-500 mt-1">Track and manage your active job submissions</p>
                        </div>

                        {applications.length === 0 ? (
                            <div className="p-20 text-center">
                                <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Briefcase size={32} className="text-zinc-200" />
                                </div>
                                <h3 className="text-lg font-bold text-[#1e293b]">No applications yet</h3>
                                <p className="text-sm text-zinc-500 mt-2 max-w-sm mx-auto">
                                    Your dream job is out there. Start applying and we'll help you track your progress.
                                </p>
                                <Link href="/jobs" className="mt-6 inline-block px-8 py-2 bg-primary text-[#1a1a1a] font-bold rounded-full hover:bg-primary/90 transition-all">
                                    View Job Feed
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-black/5">
                                {applications.map((app) => (
                                    <div key={app.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-primary/[0.01] transition-colors">
                                        <div className="flex gap-4 min-w-0">
                                            <div className="w-14 h-14 rounded-lg border border-black/5 flex items-center justify-center bg-white shadow-sm flex-shrink-0">
                                                <Image
                                                    src={app.company === "TechFlow Systems" ? "/images/techflow_logo.png" :
                                                        app.company === "Creative Pulse" ? "/images/creative_pulse_logo.png" :
                                                            app.company === "Global Soft" ? "/images/global_soft_logo.png" : "/images/appway_logo.png"}
                                                    alt={app.company}
                                                    width={40}
                                                    height={40}
                                                    className="object-contain"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-lg text-[#1e293b] leading-tight truncate">{app.jobTitle}</h3>
                                                <p className="text-sm text-[#1e293b] mt-0.5">{app.company}</p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <span className={cn(
                                                        "text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1",
                                                        statusConfig[app.status]?.bg || "bg-zinc-100",
                                                        statusConfig[app.status]?.text || "text-zinc-600"
                                                    )}>
                                                        {statusConfig[app.status]?.icon}
                                                        {app.status}
                                                    </span>
                                                    <span className="text-[10px] text-zinc-400 font-medium">Applied {app.date}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 md:flex-shrink-0">
                                            <Link
                                                href={`/jobs?id=${app.jobId}`}
                                                className="px-4 py-2 border border-black/10 text-[#1e293b] text-xs font-bold rounded-full hover:bg-black/5 transition-all flex items-center gap-2"
                                            >
                                                View Job <ArrowRight size={14} />
                                            </Link>
                                            <button
                                                onClick={() => handleWithdraw(app.jobId)}
                                                className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                                                title="Withdraw application"
                                            >
                                                <XCircle size={18} />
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
