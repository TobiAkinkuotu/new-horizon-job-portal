"use client";

import {
    Briefcase,
    MapPin,
    DollarSign,
    Clock,
    Building2,
    Globe,
    ArrowLeft,
    Share2,
    Bookmark,
    ChevronRight,
    TrendingUp,
    UserCheck,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CandidateNavbar } from "../page";

const JOB_ID_MAP: any = {
    "1": {
        title: "Senior Frontend Engineer",
        company: "TechFlow Systems",
        logo: "/images/techflow_logo.png",
        location: "Lagos, Nigeria (Remote)",
        type: "Full-time",
        salary: "$4k - $6k",
        postedAt: "2 hours ago",
        applicants: 128,
        employees: "51-200",
        industry: "Information Technology",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GraphQL"],
        description: `
      TechFlow Systems is looking for a Senior Frontend Engineer to join our core product team. You will be responsible for building high-quality, scalable web applications that deliver an exceptional user experience.
      
      ## What you will do:
      - Develop new user-facing features using React.js and Next.js.
      - Build reusable components and front-end libraries for future use.
      - Translate designs and wireframes into high-quality code.
      - Optimize components for maximum performance across a vast array of web-capable devices and browsers.
      
      ## Requirements:
      - 5+ years of experience in frontend development.
      - Strong proficiency in JavaScript/TypeScript, including DOM manipulation and the JavaScript object model.
      - Thorough understanding of React.js and its core principles.
      - Experience with popular React.js workflows (such as Redux or Context API).
      - Familiarity with newer specifications of EcmaScript.
    `
    }
};

export default function JobDetailPage({ params }: { params: { id: string } }) {
    const job = JOB_ID_MAP[params.id] || JOB_ID_MAP["1"];
    const [isSaved, setIsSaved] = useState(false);
    const [applied, setApplied] = useState(false);

    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-20 pb-20">
            <CandidateNavbar />
            <div className="max-w-[1128px] mx-auto px-4">

                {/* Navigation Breadcrumb-like */}
                <div className="mb-6">
                    <Link href="/jobs" className="flex items-center gap-1 text-zinc-500 hover:text-primary font-bold text-sm transition-colors group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Job Feed
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    {/* Main Content Area */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Job Header Card */}
                        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
                            <div className="p-6">
                                <div className="flex gap-4">
                                    <div className="w-20 h-20 rounded-lg bg-white border border-black/5 flex items-center justify-center p-2 shadow-sm">
                                        <Image src={job.logo} alt={job.company} width={64} height={64} className="object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <h1 className="text-2xl font-bold text-[#1e293b] leading-tight">{job.title}</h1>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-[#1e293b] font-bold text-sm hover:underline cursor-pointer">{job.company}</span>
                                            <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                                            <span className="text-zinc-500 text-sm">{job.location}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-semibold">
                                            <div className="flex items-center gap-1.5 text-zinc-500">
                                                <Clock size={16} className="text-zinc-400" />
                                                {job.postedAt}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-primary">
                                                <UserCheck size={16} />
                                                {job.applicants} applicants
                                            </div>
                                            <div className="flex items-center gap-1.5 text-green-600">
                                                <DollarSign size={16} className="text-green-500" />
                                                {job.salary}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-8">
                                    <button
                                        onClick={() => setApplied(true)}
                                        disabled={applied}
                                        className={cn(
                                            "flex-1 md:flex-none md:min-w-[160px] py-2.5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2",
                                            applied
                                                ? "bg-green-100 text-green-700 cursor-not-allowed border border-green-200"
                                                : "bg-primary text-[#1a1a1a] hover:bg-primary/90 shadow-md shadow-primary/20"
                                        )}
                                    >
                                        {applied ? <CheckCircle2 size={18} /> : null}
                                        {applied ? "Applied" : "Easy Apply"}
                                    </button>
                                    <button
                                        onClick={() => setIsSaved(!isSaved)}
                                        className={cn(
                                            "px-6 py-2.5 rounded-full font-bold text-sm transition-all border",
                                            isSaved
                                                ? "bg-primary/10 border-primary text-primary"
                                                : "bg-white border-primary text-primary hover:bg-primary/5"
                                        )}
                                    >
                                        {isSaved ? "Saved" : "Save"}
                                    </button>
                                    <button className="p-2.5 rounded-full border border-zinc-200 text-zinc-500 hover:bg-black/5 transition-colors">
                                        <Share2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Job Description Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-black/5 p-8">
                            <h2 className="text-xl font-bold text-[#1e293b] mb-6">About the job</h2>
                            <div className="prose prose-slate max-w-none text-zinc-600 whitespace-pre-line leading-relaxed">
                                {job.description}
                            </div>

                            <div className="mt-10 border-t border-black/5 pt-8">
                                <h3 className="text-lg font-bold text-[#1e293b] mb-4">Top Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {job.skills.map((skill: string) => (
                                        <span key={skill} className="px-3 py-1 bg-[#f3f2ef] text-[#1e293b] text-xs font-bold rounded-full">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar Area */}
                    <aside className="lg:col-span-4 space-y-6">

                        {/* About Company Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
                            <div className="p-6">
                                <h3 className="text-sm font-bold text-[#1e293b] mb-4">About the company</h3>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded bg-white border border-black/5 flex items-center justify-center p-1 flex-shrink-0">
                                        <Image src={job.logo} alt={job.company} width={40} height={40} className="object-contain" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[#1e293b] hover:underline cursor-pointer">{job.company}</p>
                                        <p className="text-xs text-zinc-500">24,562 followers</p>
                                    </div>
                                </div>
                                <button className="w-full mt-4 py-1.5 border-2 border-primary text-primary text-sm font-bold rounded-full hover:bg-primary/5 transition-colors">
                                    Follow
                                </button>

                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                                        <Building2 size={16} className="text-zinc-400" />
                                        <span>{job.employees} employees</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                                        <Globe size={16} className="text-zinc-400" />
                                        <span>{job.industry}</span>
                                    </div>
                                </div>
                            </div>
                            <Link href="/companies/1" className="block text-center py-4 border-t border-black/5 text-sm font-bold text-zinc-500 hover:bg-black/5 transition-colors">
                                View full profile
                            </Link>
                        </div>

                        {/* Application Feedback / Stats */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5">
                            <div className="flex items-center gap-2 text-primary mb-3">
                                <TrendingUp size={18} />
                                <span className="text-sm font-bold">Applicant Insight</span>
                            </div>
                            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                                You are in the <span className="text-[#1e293b] font-bold">top 10%</span> of applicants based on your profile skills in React and Tailwind.
                            </p>
                            <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                                <div className="h-full bg-primary rounded-full w-[90%]"></div>
                            </div>
                            <p className="text-[10px] text-zinc-400 mt-2 text-right font-medium">Matching score: 90%</p>
                        </div>

                        {/* Hiring Manager Card */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5">
                            <h3 className="text-sm font-bold text-[#1e293b] mb-4">Meet the hiring team</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center p-0.5">
                                    <div className="w-full h-full rounded-full bg-zinc-200 flex items-center justify-center">
                                        <UserCheck size={24} className="text-zinc-400" />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#1e293b]">Recruiter Name</p>
                                    <p className="text-xs text-zinc-500">Senior Technical Recruiter at TechFlow</p>
                                </div>
                            </div>
                            <button className="w-full mt-4 py-2 bg-zinc-100 text-zinc-700 text-xs font-bold rounded-full hover:bg-zinc-200 transition-colors">
                                Message
                            </button>
                        </div>

                    </aside>

                </div>
            </div>
        </div>
    );
}
