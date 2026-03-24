"use client";

import {
    Search,
    Filter,
    Download,
    User,
    Mail,
    Calendar,
    CheckCircle,
    XCircle,
    Clock,
    MoreHorizontal,
    ChevronDown,
    ArrowUpRight,
    FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function ApplicationsPage() {
    const [applications, setApplications] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const stored = localStorage.getItem("nh_applications");
        if (stored) {
            setApplications(JSON.parse(stored));
        }
        setIsLoading(false);
    }, []);

    const filtered = applications.filter(app =>
        app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const updateStatus = (appId: string, newStatus: string) => {
        const updated = applications.map(app =>
            app.id === appId ? { ...app, status: newStatus } : app
        );
        setApplications(updated);
        localStorage.setItem("nh_applications", JSON.stringify(updated));
    };

    const downloadCSV = () => {
        if (applications.length === 0) return;
        const headers = ["ID", "Candidate Name", "Email", "Job Title", "Company", "Status", "Date"];
        const rows = applications.map(a => [a.id, a.candidateName, a.email || "N/A", a.jobTitle, a.company, a.status, a.date]);
        const csvContent = "data:text/csv;charset=utf-8,"
            + [headers, ...rows].map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `nh_applications_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Applications</h1>
                    <p className="text-zinc-500 text-sm mt-1">Review and manage candidate submissions in real-time.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={downloadCSV}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-black/5 text-zinc-600 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm"
                    >
                        <Download size={18} />
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1a1a1a] text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg">
                        Bulk Actions
                        <ChevronDown size={18} />
                    </button>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
                {["All Applications", "In Review", "Interviewing", "Offered", "Rejected"].map((f, i) => (
                    <button
                        key={f}
                        className={cn(
                            "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                            i === 0
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-white text-zinc-500 border-black/5 hover:border-zinc-300"
                        )}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-black/5 bg-zinc-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by candidate name or job title..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-2 bg-white border border-black/5 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/20 transition-all outline-none shadow-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <span className="text-xs font-bold text-zinc-400 uppercase ml-2 whitespace-nowrap">Sorted by: Newest</span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] border-b border-black/5">
                                <th className="px-8 py-5">Candidate</th>
                                <th className="px-8 py-5">Role Applied</th>
                                <th className="px-8 py-5">Applied Date</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {filtered.length > 0 ? filtered.map((app) => (
                                <tr key={app.id} className="hover:bg-amber-500/[0.02] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-[#fbbe15]/10 flex items-center justify-center border border-amber-200 flex-shrink-0">
                                                <Image src={app.avatar || "/images/avatar_male.png"} alt={app.candidateName} width={32} height={32} className="rounded-xl object-cover" />
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <span className="font-bold text-[#1e293b] group-hover:text-amber-600 transition-colors truncate">{app.candidateName}</span>
                                                <span className="text-zinc-400 text-xs flex items-center gap-1">
                                                    <Mail size={12} /> {app.email || "view@candidate.com"}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-[#1e293b] text-sm">{app.jobTitle}</span>
                                            <span className="text-zinc-400 text-xs">{app.company}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-zinc-500 text-xs font-medium">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} className="text-zinc-300" />
                                            {app.date}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm",
                                                app.status === "Hired" || app.status === "Offered" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                                    app.status === "Rejected" ? "bg-rose-50 text-rose-600 border-rose-100" :
                                                        app.status === "Interview" || app.status === "Interviewing" ? "bg-purple-50 text-purple-600 border-purple-100" :
                                                            "bg-blue-50 text-blue-600 border-blue-100"
                                            )}>
                                                {app.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2 outline-none">
                                            <button className="p-2 text-zinc-400 hover:text-amber-500 hover:bg-amber-50 rounded-xl transition-all border border-transparent hover:border-amber-100">
                                                <FileText size={18} />
                                            </button>
                                            <button className="px-4 py-2 bg-[#1a1a1a] text-white text-[10px] font-bold rounded-xl hover:bg-black transition-all flex items-center gap-1.5 shadow-md">
                                                Manage <ArrowUpRight size={12} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-8 py-20 text-center">
                                        <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Clock size={32} className="text-zinc-200" />
                                        </div>
                                        <h3 className="text-lg font-bold text-[#1e293b]">Waiting for applications</h3>
                                        <p className="text-sm text-zinc-500 mt-1 max-w-xs mx-auto">
                                            Candidates haven't applied to any roles yet. Check back soon for live updates.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 border-t border-black/5 flex items-center justify-between text-xs font-bold text-zinc-400 uppercase tracking-widest">
                    <span>Showing {applications.length} results</span>
                    <div className="flex gap-4">
                        <button className="hover:text-[#1e293b] disabled:opacity-30">Previous</button>
                        <button className="hover:text-[#1e293b]">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
