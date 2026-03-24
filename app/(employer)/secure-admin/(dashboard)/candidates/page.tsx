"use client";

import {
    Search,
    MapPin,
    Eye,
    ChevronDown,
    Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function CandidatesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [candidates, setCandidates] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch('/api/talent');
                const data = await res.json();
                setCandidates(Array.isArray(data) ? data : []);
            } catch (e) {
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };
        load();
    }, []);

    const filtered = candidates.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Talent Pool</h1>
                    <p className="text-zinc-500 text-sm mt-1">Access the live network of candidates synced with your database.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-black/5 text-zinc-600 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm">
                        <Download size={18} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-black/5 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, role, or skill..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-2.5 bg-zinc-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500/10"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 bg-[#1a1a1a] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md">
                        Find AI Matches
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] border-b border-black/5 bg-zinc-50/50">
                            <th className="px-8 py-5">Candidate</th>
                            <th className="px-8 py-5">Location</th>
                            <th className="px-8 py-5">Top Skills</th>
                            <th className="px-8 py-5">AI Match</th>
                            <th className="px-8 py-5">Status</th>
                            <th className="px-8 py-5 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {isLoading ? (
                             <tr><td colSpan={6} className="text-center py-20 text-zinc-400">Loading live talent data...</td></tr>
                        ) : filtered.map((candidate) => (
                            <tr key={candidate.id} className="hover:bg-amber-500/[0.01] transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center overflow-hidden">
                                            <Image src={candidate.avatar} alt={candidate.name} width={48} height={48} className="object-cover" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold text-[#1e293b] group-hover:text-primary transition-colors">{candidate.name}</span>
                                            <span className="text-zinc-400 text-xs">{candidate.title}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-zinc-500 text-xs font-medium">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin size={14} className="text-zinc-300" />
                                        {candidate.location}
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex gap-1.5 flex-wrap">
                                        {candidate.skills.slice(0, 3).map((s: string) => (
                                            <span key={s} className="px-2 py-0.5 bg-zinc-50 border border-black/5 text-zinc-500 rounded text-[9px] font-bold">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden w-20">
                                            <div
                                                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${candidate.matchScore}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-[10px] font-black text-[#1e293b]">{candidate.matchScore}%</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-transparent shadow-sm",
                                        candidate.status === "Actively looking" ? "bg-emerald-50 text-emerald-600" :
                                            candidate.status === "Open to offers" ? "bg-blue-50 text-blue-600" :
                                                "bg-zinc-100 text-zinc-500"
                                    )}>
                                        {candidate.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-2 text-zinc-400 hover:text-primary transition-all">
                                        <Eye size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
