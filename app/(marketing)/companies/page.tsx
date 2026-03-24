"use client";

import { useState } from "react";
import {
    Search,
    Building2,
    MapPin,
    Users,
    Plus,
    Filter,
    Check,
    Briefcase
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CandidateNavbar } from "@/components/layout/CandidateNavbar";
import { cn } from "@/lib/utils";

const COMPANIES_DATA = [
    {
        id: "1",
        name: "TechFlow Systems",
        logo: "/images/techflow_logo.png",
        industry: "IT Services",
        location: "Lagos, Nigeria",
        followers: "24.5k",
        jobsCount: 12,
        following: true
    },
    {
        id: "2",
        name: "Creative Pulse",
        logo: "/images/creative_pulse_logo.png",
        industry: "Design Agency",
        location: "Abuja, Nigeria",
        followers: "12.2k",
        jobsCount: 4,
        following: false
    },
    {
        id: "3",
        name: "Global Soft",
        logo: "/images/global_soft_logo.png",
        industry: "Software Development",
        location: "Enugu, Nigeria",
        followers: "8.9k",
        jobsCount: 7,
        following: false
    },
    {
        id: "4",
        name: "AppWay",
        logo: "/images/appway_logo.png",
        industry: "Mobile Apps",
        location: "Lagos, Nigeria",
        followers: "15.7k",
        jobsCount: 9,
        following: true
    },
    {
        id: "5",
        name: "Kuda Bank",
        logo: "/images/global_soft_logo.png",
        industry: "Fintech",
        location: "Lagos, Nigeria",
        followers: "102k",
        jobsCount: 15,
        following: false
    }
];

export default function CompaniesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [companies, setCompanies] = useState(COMPANIES_DATA);

    const toggleFollow = (id: string) => {
        setCompanies(prev => prev.map(c =>
            c.id === id ? { ...c, following: !c.following } : c
        ));
    };

    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-20 pb-20">
            <CandidateNavbar />
            <div className="max-w-[1128px] mx-auto px-4">

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-[#1e293b]">Top Companies</h1>
                        <p className="text-zinc-500 text-sm">Discover great companies to work for and follow them for updates.</p>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search companies"
                            className="w-full md:w-[300px] bg-white border border-black/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {companies.map((company) => (
                        <div key={company.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition-all flex flex-col">
                            <div className="h-20 bg-primary/10"></div>
                            <div className="px-6 pb-6 flex-1 flex flex-col items-center">
                                <div className="w-20 h-20 bg-white border border-black/5 rounded-xl -mt-10 p-2 shadow-md flex items-center justify-center overflow-hidden">
                                    <Image src={company.logo} alt={company.name} width={64} height={64} className="object-contain" />
                                </div>
                                <div className="text-center mt-4 mb-6">
                                    <h3 className="font-bold text-[#1e293b] text-lg hover:text-primary transition-colors cursor-pointer">{company.name}</h3>
                                    <p className="text-sm text-zinc-500">{company.industry}</p>
                                    <p className="text-xs text-zinc-400 mt-1 flex items-center justify-center gap-1">
                                        <MapPin size={12} /> {company.location}
                                    </p>
                                </div>

                                <div className="w-full grid grid-cols-2 gap-4 border-y border-black/5 py-3 mb-6">
                                    <div className="text-center">
                                        <p className="text-sm font-bold text-[#1e293b]">{company.followers}</p>
                                        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Followers</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm font-bold text-[#1e293b]">{company.jobsCount}</p>
                                        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Open Jobs</p>
                                    </div>
                                </div>

                                <div className="w-full mt-auto flex gap-2">
                                    <button
                                        onClick={() => toggleFollow(company.id)}
                                        className={cn(
                                            "flex-1 py-1.5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2",
                                            company.following
                                                ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                                                : "bg-primary text-[#1a1a1a] hover:bg-primary/90"
                                        )}
                                    >
                                        {company.following ? <Check size={16} /> : <Plus size={16} />}
                                        {company.following ? "Following" : "Follow"}
                                    </button>
                                    <Link href={`/jobs`} className="flex-1 py-1.5 border border-primary text-primary text-center rounded-full font-bold text-sm hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                                        <Briefcase size={16} />
                                        Jobs
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
