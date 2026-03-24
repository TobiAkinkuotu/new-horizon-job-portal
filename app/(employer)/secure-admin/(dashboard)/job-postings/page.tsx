"use client";

import {
    Search,
    Plus,
    Filter,
    MoreVertical,
    Briefcase,
    MapPin,
    Clock,
    DollarSign,
    ChevronRight,
    Circle,
    Eye,
    Edit3,
    Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchJobs, deleteJob, updateJob } from "@/lib/api";

export default function JobPostingsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [allJobs, setAllJobs] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadJobs = async () => {
            try {
                // Fetch jobs from the backend API
                const jobs = await fetchJobs();
                setAllJobs(jobs);
            } catch (error) {
                console.error("Failed to load jobs", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        loadJobs();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this posting?")) return;
        
        try {
            await deleteJob(id);
            setAllJobs(prev => prev.filter(j => j.id !== id));
        } catch (error) {
            alert("Failed to delete job.");
        }
    };

    const toggleStatus = async (job: any) => {
        const nextStatus = job.status === "Active" ? "Closed" : "Active";
        
        try {
            const updatedJob = await updateJob(job.id, { status: nextStatus });
            setAllJobs(prev => prev.map(j => j.id === job.id ? updatedJob : j));
        } catch (error) {
            alert("Failed to update job status.");
        }
    };

    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Job Postings</h1>
                    <p className="text-zinc-500 text-sm mt-1">Manage, track, and publish new opportunities to the New Horizon feed.</p>
                </div>
                <Link
                    href="/secure-admin/job-postings/new"
                    className="flex items-center gap-2 px-6 py-3 bg-[#fbbe15] text-[#1a1a1a] rounded-xl font-bold shadow-lg shadow-amber-500/10 hover:bg-[#e6ad00] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                    <Plus size={20} />
                    Post New Job
                </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Active Listings</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold text-[#1e293b]">{allJobs.filter(j => j.status === "Active").length}</h3>
                        <span className="text-emerald-600 text-[10px] font-bold bg-emerald-50 px-2 py-1 rounded-full">+2 this week</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Total Applicants</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold text-[#1e293b]">1,284</h3>
                        <span className="text-primary text-[10px] font-bold bg-primary/10 px-2 py-1 rounded-full">84% high match</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Time to Hire</p>
                    <div className="flex items-end justify-between mt-2">
                        <h3 className="text-2xl font-bold text-[#1e293b]">18 Days</h3>
                        <span className="text-zinc-400 text-[10px] font-bold bg-zinc-50 px-2 py-1 rounded-full">Avg. Platform Speed</span>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-black/5 shadow-sm sticky top-2 z-10 mx-[-4px]">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search jobs by title or company..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-2.5 bg-zinc-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-amber-500/20 transition-all outline-none"
                    />
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-black/5 rounded-xl text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-colors w-full sm:w-auto shadow-sm">
                        <Filter size={16} />
                        All Departments
                    </button>
                    <select className="px-4 py-2.5 bg-[#1a1a1a] text-white border-none rounded-xl text-xs font-bold hover:bg-[#2a2a2a] transition-colors cursor-pointer outline-none w-full sm:w-auto shadow-md">
                        <option>Status: Active</option>
                        <option>Status: Draft</option>
                        <option>Status: Closed</option>
                        <option>Status: All</option>
                    </select>
                </div>
            </div>

            {/* Jobs Card Container */}
            <div className="space-y-4">
                {allJobs.filter(j =>
                    j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    j.company.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((job) => (
                    <div key={job.id} className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm hover:border-amber-500/20 hover:shadow-md transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex gap-5">
                            <div className="w-16 h-16 rounded-xl border border-black/5 flex items-center justify-center bg-white shadow-sm flex-shrink-0 p-3 group-hover:scale-105 transition-transform">
                                <Image src={job.logo} alt={job.company} width={48} height={48} className="object-contain" />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="font-bold text-lg text-[#1e293b] group-hover:text-[#fbbe15] transition-colors">{job.title}</h3>
                                    <span
                                        onClick={() => toggleStatus(job)}
                                        className={cn(
                                            "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border cursor-pointer hover:opacity-80",
                                            job.status === "Active" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                                job.status === "Draft" ? "bg-zinc-100 text-zinc-500 border-zinc-200" :
                                                    "bg-rose-50 text-rose-600 border-rose-100"
                                        )}>
                                        {job.status}
                                    </span>
                                </div>
                                <p className="text-sm font-medium text-zinc-600">{job.company}</p>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                                    <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                                        <MapPin size={14} className="text-zinc-300" /> {job.location}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                                        <DollarSign size={14} className="text-zinc-300" /> {job.salary}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                                        <Clock size={14} className="text-zinc-300" /> {job.type}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-black/5 pt-4 md:pt-0 md:pl-10">
                            <div className="text-center md:text-right">
                                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Applicants</p>
                                <p className="text-xl font-black text-[#1e293b]">{job.applicants}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2.5 text-zinc-400 hover:text-amber-500 hover:bg-amber-50 rounded-xl transition-all shadow-sm border border-transparent hover:border-amber-100" title="View Public Page">
                                    <Eye size={18} />
                                </button>
                                <button className="p-2.5 text-zinc-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all shadow-sm border border-transparent hover:border-blue-100" title="Edit Posting">
                                    <Edit3 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(job.id)}
                                    className="p-2.5 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shadow-sm border border-transparent hover:border-rose-100"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {allJobs.length === 0 && (
                <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-zinc-200">
                    <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Briefcase size={32} className="text-zinc-200" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1e293b]">No active job postings</h3>
                    <p className="text-sm text-zinc-500 mt-1">Start by creating your first opportunity.</p>
                </div>
            )}
        </div>
    );
}
