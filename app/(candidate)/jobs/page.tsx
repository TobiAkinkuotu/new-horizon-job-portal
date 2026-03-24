"use client";

import { useState, useEffect } from "react";
import {
    Search,
    MapPin,
    Briefcase,
    DollarSign,
    Filter,
    ChevronRight,
    Bookmark,
    Share2,
    Clock,
    TrendingUp,
    User,
    Building2,
    Home,
    Users,
    MessageSquare,
    Bell,
    Grid
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { fetchJobs } from "@/lib/api";
import { applyToJobAction, toggleSaveJobAction } from "@/app/actions/job-actions";
import { useToastContext } from "@/components/ui/toast";
import { useAuth } from "@/lib/auth/AuthContext";

export default function JobFeedPage() {
    const { user } = useAuth();
    const { show: showToast } = useToastContext();
    const [filterRemote, setFilterRemote] = useState(false);
    const [filterSalary, setFilterSalary] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
    const [allJobs, setAllJobs] = useState<any[]>([]);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const load = async () => {
        try {
            const dbJobs = await fetchJobs();
            setAllJobs(Array.isArray(dbJobs) ? dbJobs : []);
        } catch(e) { console.error(e) }
    };

    useEffect(() => {
        load();
    }, []);

    const handleApply = async (jobId: string) => {
        const result = await applyToJobAction(jobId);
        if (result.success) {
            showToast({ title: "Application Sent!", description: "You have successfully applied for this position.", variant: "success" });
            load(); // Refresh state
        } else {
            showToast({ title: "Error", description: result.error, variant: "destructive" });
        }
    };

    const handleToggleSave = async (jobId: string) => {
        const result = await toggleSaveJobAction(jobId);
        if (result.error) {
            showToast({ title: "Error", description: result.error, variant: "destructive" });
        } else {
            load(); // Refresh to show saved status
        }
    };

    const filteredJobs = allJobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.company.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRemote = !filterRemote || job.location.toLowerCase().includes("remote");
        const matchesSalary = !filterSalary || job.salary.includes("$1"); // Simple mock logic for $100k+
        return matchesSearch && matchesRemote && matchesSalary && (job as any).status !== "Draft";
    });

    const selectedJob = allJobs.find(j => j.id === selectedJobId) || filteredJobs[0] || allJobs[0] || null;

    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-6 pb-10">
            <div className="max-w-[1128px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Column: Profile Summary */}
                <aside className="lg:col-span-3 hidden lg:block space-y-4">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
                        <div className="h-14 bg-primary/20"></div>
                        <div className="px-3 pb-4">
                            <div className="w-16 h-16 rounded-full bg-white border-2 border-white -mt-8 mx-auto overflow-hidden shadow-md">
                                <div className="w-full h-full bg-[#e0e0e0] flex items-center justify-center relative">
                                    <Image src="/images/avatar_male.png" alt="Candidate User" fill className="object-cover" />
                                </div>
                            </div>
                            <div className="text-center mt-3">
                                <Link href="/profile" className="font-bold text-[#1e293b] hover:underline decoration-2">
                                    {user?.firstName} {user?.lastName || "Candidate User"}
                                </Link>
                                <p className="text-xs text-zinc-500 mt-1">{user?.role === "candidate" ? "Senior Software Engineer" : "Hiring Manager"}</p>
                            </div>
                            <div className="border-t border-black/5 mt-4 pt-4 space-y-3">
                                <div className="flex justify-between text-xs font-semibold px-2">
                                    <span className="text-zinc-500">Profile viewers</span>
                                    <span className="text-primary">156</span>
                                </div>
                                <div className="flex justify-between text-xs font-semibold px-2">
                                    <span className="text-zinc-500">Saved Jobs</span>
                                    <span className="text-primary">{user?.savedJobs?.length || 0}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-sm border border-black/5">
                        <h3 className="text-sm font-bold text-[#1e293b] mb-4">My Items</h3>
                        <div className="space-y-3">
                            <Link href="/saved-jobs" className="flex items-center gap-2 text-xs text-zinc-600 hover:text-primary transition-colors">
                                <Bookmark size={16} />
                                <span>Saved Jobs ({user?.savedJobs?.length || 0})</span>
                            </Link>
                            <Link href="/my-applications" className="flex items-center gap-2 text-xs text-zinc-600 hover:text-primary transition-colors">
                                <Briefcase size={16} />
                                <span>My Applications ({user?.appliedJobs?.length || 0})</span>
                            </Link>
                        </div>
                    </div>
                </aside>

                {/* Main Middle & Right Area */}
                <main className="lg:col-span-9 space-y-4">
                    {/* Top Search & Filter Bar */}
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-black/5">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search for jobs, skills, or companies..."
                                className="w-full bg-[#f3f2ef] border-none rounded-lg pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 no-scrollbar">
                            <button
                                onClick={() => { setFilterRemote(false); setFilterSalary(false); }}
                                className={cn(
                                    "px-4 py-1.5 text-xs font-bold rounded-full border transition-all",
                                    (!filterRemote && !filterSalary) ? "bg-primary border-primary text-[#1a1a1a]" : "bg-white border-black/20 text-zinc-600 hover:bg-black/5"
                                )}
                            >
                                All Jobs
                            </button>
                            <button
                                onClick={() => setFilterRemote(!filterRemote)}
                                className={cn(
                                    "px-4 py-1.5 text-xs font-bold rounded-full border transition-all",
                                    filterRemote ? "bg-primary border-primary text-[#1a1a1a]" : "bg-white border-black/20 text-zinc-600 hover:bg-black/5"
                                )}
                            >
                                Remote Only
                            </button>
                            <button
                                onClick={() => setFilterSalary(!filterSalary)}
                                className={cn(
                                    "px-4 py-1.5 text-xs font-bold rounded-full border transition-all",
                                    filterSalary ? "bg-primary border-primary text-[#1a1a1a]" : "bg-white border-black/20 text-zinc-600 hover:bg-black/5"
                                )}
                            >
                                Salary $5k+
                            </button>
                        </div>
                    </div>

                    {/* Split View Container */}
                    {!selectedJob ? (
                        <div className="flex flex-col items-center justify-center pt-20 pb-40">
                            <Briefcase size={40} className="text-zinc-300 mb-4" />
                            <h3 className="text-lg font-bold text-[#1e293b]">No jobs found</h3>
                            <p className="text-sm text-zinc-500">There are currently no active job listings matching your criteria.</p>
                        </div>
                    ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-10 gap-4 min-h-[600px] items-start">
                        {/* Job List */}
                        <div className="lg:col-span-4 space-y-3">
                            <div className="flex items-center justify-between px-1 mb-2">
                                <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{filteredJobs.length} active jobs</p>
                            </div>
                            <div className="space-y-3 overflow-y-auto max-h-[80vh] no-scrollbar pr-1">
                                {filteredJobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className={cn(
                                            "bg-white rounded-xl p-4 shadow-sm border border-black/5 hover:shadow-md transition-all cursor-pointer group relative",
                                            selectedJobId === job.id && "ring-2 ring-primary bg-primary/[0.02]"
                                        )}
                                        onClick={() => setSelectedJobId(job.id)}
                                    >
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded bg-white border border-black/5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                                                <Image src={job.logo} alt={job.company} width={32} height={32} className="object-contain" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-[#1e293b] text-sm truncate group-hover:text-primary transition-colors">{job.title}</h3>
                                                <p className="text-xs text-[#1e293b] mt-0.5">{job.company}</p>
                                                <p className="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">
                                                    <MapPin size={10} /> {job.location}
                                                </p>
                                                <div className="flex items-center gap-2 mt-3">
                                                    <span className="text-[8px] font-bold px-1.5 py-0.5 bg-green-100 text-green-700 rounded uppercase">{job.type}</span>
                                                    <span className="text-[10px] text-zinc-400 ml-auto font-medium">{job.postedAt}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            className="absolute top-4 right-4 p-1.5 hover:bg-black/5 rounded-full transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleToggleSave(job.id);
                                            }}
                                        >
                                            <Bookmark
                                                size={16}
                                                className={cn(job.isSaved ? "text-primary fill-primary" : "text-zinc-300")}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Job Detail Pane (Sticky) */}
                        <div className="lg:col-span-6 hidden lg:block sticky top-[84px]">
                            <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden h-[80vh] flex flex-col">
                                <div className="p-6 border-b border-black/5">
                                    <div className="flex items-start gap-4">
                                        <div className="w-16 h-16 rounded-lg bg-white border border-black/5 flex items-center justify-center p-2 shadow-sm">
                                            <Image src={selectedJob.logo} alt={selectedJob.company} width={48} height={48} className="object-contain" />
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-xl font-bold text-[#1e293b] leading-tight hover:underline cursor-pointer">{selectedJob.title}</h2>
                                            <p className="text-sm font-medium text-[#1e293b] mt-1">{selectedJob.company} • {selectedJob.location}</p>
                                            <p className="text-xs text-zinc-500 mt-2 flex items-center gap-4">
                                                <span className="flex items-center gap-1"><Clock size={12} /> {selectedJob.postedAt} </span>
                                                <span className="text-primary font-bold">28 applicants</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 mt-6">
                                        <button
                                            onClick={() => handleApply(selectedJob.id)}
                                            className={cn(
                                                "px-8 py-2 rounded-full font-bold text-sm transition-all shadow-lg",
                                                selectedJob.hasApplied
                                                    ? "bg-green-100 text-green-700 border border-green-200 cursor-default"
                                                    : "bg-primary text-[#1a1a1a] hover:bg-primary/90 shadow-primary/20"
                                            )}
                                            disabled={selectedJob.hasApplied}
                                        >
                                            {selectedJob.hasApplied ? "Applied" : "Easy Apply"}
                                        </button>
                                        <button
                                            onClick={() => handleToggleSave(selectedJob.id)}
                                            className={cn(
                                                "px-8 py-2 rounded-full font-bold text-sm transition-all border",
                                                selectedJob.isSaved
                                                    ? "bg-primary/10 border-primary text-primary"
                                                    : "bg-white border-primary text-primary hover:bg-primary/5"
                                            )}
                                        >
                                            {selectedJob.isSaved ? "Saved" : "Save"}
                                        </button>
                                        <button className="p-2 rounded-full border border-black/10 text-zinc-500 hover:bg-black/5 transition-colors">
                                            <Share2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-200">
                                    <div className="prose prose-sm max-w-none text-zinc-600 leading-relaxed">
                                        <h3 className="text-[#1e293b] font-bold text-md mb-2">About the job</h3>
                                        <p>{selectedJob.description}</p>

                                        <h3 className="text-[#1e293b] font-bold text-md mb-2 mt-6">Key Skills</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedJob.tags?.map((tag: string) => (
                                                <span key={tag} className="px-3 py-1 bg-zinc-100 text-[#1e293b] text-[10px] font-bold rounded-full">{tag}</span>
                                            ))}
                                        </div>

                                        <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
                                            <div className="flex items-center gap-2 text-primary mb-2">
                                                <TrendingUp size={16} />
                                                <span className="text-xs font-bold uppercase tracking-wider">Hiring Insight</span>
                                            </div>
                                            <p className="text-xs text-zinc-600 font-medium">This company is actively reviewing applications and usually responds within 2 days.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                </main>
            </div>
        </div>
    );
}
