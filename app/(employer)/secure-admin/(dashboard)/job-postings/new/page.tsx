"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Briefcase, Building2, MapPin, DollarSign, List, Check } from "lucide-react";
import Link from "next/link";
import { createJob } from "@/lib/api";

export default function NewJobPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "Remote",
        type: "Full-time",
        salary: "",
        status: "Active"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            await createJob(formData);
            router.push("/secure-admin/job-postings");
        } catch (error) {
            alert("Failed to create job posting. Please try again.");
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/secure-admin/job-postings" className="p-2 bg-white border border-black/5 rounded-full shadow-sm hover:bg-zinc-50 transition-colors">
                    <ArrowLeft size={20} className="text-zinc-600" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Create Job Posting</h1>
                    <p className="text-zinc-500 text-sm mt-1">Fill out the details below to publish a new opportunity.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-black/5 shadow-sm space-y-8">
                
                {/* Basic Details */}
                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-[#1e293b] flex items-center gap-2 border-b border-black/5 pb-2">
                        <Briefcase size={18} className="text-amber-500" /> Basic Details
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Job Title *</label>
                            <input 
                                required
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                type="text" 
                                placeholder="e.g. Senior Frontend Engineer" 
                                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Company Name *</label>
                            <div className="relative">
                                <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                                <input 
                                    required
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    type="text" 
                                    placeholder="e.g. TechFlow Systems" 
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logistics */}
                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-[#1e293b] flex items-center gap-2 border-b border-black/5 pb-2">
                        <MapPin size={18} className="text-amber-500" /> Logistics & Compensation
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Location</label>
                            <input 
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                type="text" 
                                placeholder="e.g. Lagos, NG (Remote)" 
                                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Employment Type</label>
                            <select 
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Salary Range</label>
                            <div className="relative">
                                <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                                <input 
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    type="text" 
                                    placeholder="e.g. $100k - $120k" 
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-black/10 bg-zinc-50 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="border-black/5" />

                <div className="flex items-center justify-end gap-4 pt-4">
                    <Link href="/secure-admin/job-postings" className="px-6 py-3 text-sm font-bold text-zinc-500 hover:text-[#1e293b] transition-colors">
                        Cancel
                    </Link>
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex items-center gap-2 px-8 py-3 bg-[#1a1a1a] text-white rounded-xl font-bold shadow-lg shadow-black/10 hover:bg-black transition-all disabled:opacity-70"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span> Publishing...</span>
                        ) : (
                            <><Check size={18} /> Publish Job</>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
