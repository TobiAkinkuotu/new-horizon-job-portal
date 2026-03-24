"use client";

import {
    Search,
    Plus,
    Building2,
    MapPin,
    Briefcase,
    ArrowUpRight,
    MoreHorizontal,
    Globe,
    Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const COMPANIES = [
    { id: "C-001", name: "TechFlow Systems", location: "Lagos, Nigeria", jobs: 12, employees: "50-100", logo: "/images/techflow_logo.png", sector: "Software" },
    { id: "C-002", name: "Creative Pulse", location: "Abuja, Nigeria", jobs: 8, employees: "10-50", logo: "/images/creative_pulse_logo.png", sector: "Design" },
    { id: "C-003", name: "Global Soft", location: "Enugu, Nigeria", jobs: 15, employees: "100-500", logo: "/images/global_soft_logo.png", sector: "IT Services" },
    { id: "C-004", name: "AppWay", location: "Remote / USA", jobs: 6, employees: "50-100", logo: "/images/appway_logo.png", sector: "Fintech" },
];

export default function CompaniesPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filtered = COMPANIES.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.sector.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Partner Companies</h1>
                    <p className="text-zinc-500 text-sm mt-1">Manage corporate profiles and their associated job listings.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#fbbe15] text-[#1a1a1a] rounded-xl font-bold shadow-lg shadow-amber-500/10 hover:bg-[#e6ad00] transition-all">
                    <Plus size={20} />
                    Add Company
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search partners by name or sector..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-2.5 bg-zinc-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500/10"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Total: {COMPANIES.length} Partners</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {filtered.map((company) => (
                    <div key={company.id} className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-zinc-400 hover:text-amber-500 hover:bg-amber-50 rounded-xl">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        <div className="w-16 h-16 rounded-2xl border border-black/5 bg-white p-3 flex items-center justify-center shadow-sm mb-4">
                            <Image src={company.logo} alt={company.name} width={48} height={48} className="object-contain" />
                        </div>

                        <h3 className="font-bold text-[#1e293b] text-lg group-hover:text-amber-600 transition-colors">{company.name}</h3>
                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-4">{company.sector}</p>

                        <div className="space-y-3 pt-4 border-t border-black/5">
                            <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                                <MapPin size={14} className="text-zinc-300" />
                                {company.location}
                            </div>
                            <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                                <Users size={14} className="text-zinc-300" />
                                {company.employees} employees
                            </div>
                            <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                                <Briefcase size={14} className="text-zinc-300" />
                                {company.jobs} active jobs
                            </div>
                        </div>

                        <button className="w-full mt-6 py-3 bg-zinc-50 text-[#1e293b] text-xs font-bold rounded-xl hover:bg-[#fbbe15] hover:text-[#1a1a1a] transition-all flex items-center justify-center gap-2 group/btn">
                            View Profile
                            <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
