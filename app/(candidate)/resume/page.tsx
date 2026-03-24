"use client";

import { useState } from "react";
import { Download, FileText, CheckCircle2, ChevronRight, LayoutTemplate, Briefcase, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ResumeBuilderPage() {
    const [template, setTemplate] = useState("modern");
    
    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-6 pb-20">
            
            {/* Header */}
            <div className="bg-[#1e293b] text-white py-12 mb-8">
                <div className="max-w-[1128px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">AI Resume Builder</h1>
                        <p className="text-zinc-400 font-medium">Turn your New Horizon profile into a winning resume in seconds.</p>
                    </div>
                    <button className="px-8 py-3 bg-amber-500 text-[#1a1a1a] font-bold rounded-xl shadow-lg hover:bg-amber-400 transition-colors flex items-center gap-2 flex-shrink-0">
                        <Download size={18} /> Download PDF
                    </button>
                </div>
            </div>

            <div className="max-w-[1128px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
                
                {/* Editor Sidebar */}
                <aside className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
                        <div className="p-4 border-b border-black/5 bg-zinc-50">
                            <h2 className="font-bold text-[#1e293b] flex items-center gap-2">
                                <LayoutTemplate size={18} className="text-primary" /> Template Style
                            </h2>
                        </div>
                        <div className="p-4 grid grid-cols-2 gap-3">
                            {["modern", "classic", "minimalist", "creative"].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setTemplate(t)}
                                    className={cn(
                                        "py-3 px-2 border rounded-lg text-xs font-bold capitalize transition-all",
                                        template === t 
                                            ? "border-primary bg-primary/5 text-primary shadow-sm"
                                            : "border-black/5 text-zinc-500 hover:border-black/20 hover:bg-zinc-50"
                                    )}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
                        <div className="p-4 border-b border-black/5 bg-zinc-50">
                            <h2 className="font-bold text-[#1e293b] flex items-center gap-2">
                                <FileText size={18} className="text-primary" /> Resume Sections
                            </h2>
                        </div>
                        <div className="divide-y divide-black/5">
                            {["Personal Details", "Professional Summary", "Work Experience", "Education", "Skills & Certifications"].map((section, i) => (
                                <div key={i} className="p-4 flex items-center justify-between group cursor-pointer hover:bg-zinc-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 size={16} className="text-emerald-500" />
                                        <span className="text-sm font-semibold text-[#1e293b]">{section}</span>
                                    </div>
                                    <ChevronRight size={16} className="text-zinc-300 group-hover:text-primary transition-colors" />
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Resume Preview */}
                <main className="lg:col-span-8">
                    <div className="bg-white p-8 md:p-12 rounded-xl shadow-xl border border-black/5 min-h-[800px]">
                        
                        {/* Mock Resume Content based on template selection */}
                        <div className={cn(
                            "transition-all duration-300",
                            template === "modern" ? "font-sans" : template === "classic" ? "font-serif" : "font-mono"
                        )}>
                            <header className={cn(
                                "border-b-2 border-zinc-200 pb-6 mb-8",
                                template === "creative" ? "text-center border-amber-500" : ""
                            )}>
                                <h1 className={cn(
                                    "text-4xl text-[#1e293b] tracking-tight",
                                    template === "classic" ? "font-bold" : "font-black"
                                )}>Candidate User</h1>
                                <p className="text-lg text-primary font-bold mt-1">Senior Full-stack Developer</p>
                                
                                <div className={cn(
                                    "flex flex-wrap gap-4 mt-4 text-sm text-zinc-500 font-medium",
                                    template === "creative" ? "justify-center" : ""
                                )}>
                                    <span>Lagos, Nigeria</span> •
                                    <span>candidate@example.com</span> •
                                    <span>+234 800 000 0000</span> •
                                    <span>linkedin.com/in/candidate</span>
                                </div>
                            </header>

                            <section className="mb-8">
                                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest mb-3">Professional Summary</h3>
                                <p className="text-sm text-zinc-700 leading-relaxed">
                                    Passionate software engineer with over 6 years of experience building scalable web applications. Expert in React, Node.js, and cloud architecture. Constantly learning and exploring new technologies to solve complex problems and deliver high-quality digital products.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Briefcase size={16} className="text-zinc-300" /> Experience
                                </h3>
                                
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-[#1e293b]">Senior Frontend Developer <span className="text-zinc-400 font-medium ml-2">TechFlow Systems</span></h4>
                                            <span className="text-xs font-bold text-primary">Jan 2022 - Present</span>
                                        </div>
                                        <p className="text-xs text-zinc-500 mb-2 italic">Lagos, Nigeria (Remote)</p>
                                        <ul className="list-disc list-inside text-sm text-zinc-700 space-y-1.5 marker:text-zinc-300">
                                            <li>Leading the frontend team in developing high-performance web applications using Next.js and Tailwind CSS.</li>
                                            <li>Improved overall site performance by 40% through code splitting and efficient state management.</li>
                                            <li>Mentored junior developers and established code review best practices.</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-[#1e293b]">Software Engineer <span className="text-zinc-400 font-medium ml-2">Global Soft</span></h4>
                                            <span className="text-xs font-bold text-zinc-500">Jun 2019 - Dec 2021</span>
                                        </div>
                                        <p className="text-xs text-zinc-500 mb-2 italic">Enugu, Nigeria</p>
                                        <ul className="list-disc list-inside text-sm text-zinc-700 space-y-1.5 marker:text-zinc-300">
                                            <li>Developed and maintained microservices architecture using Node.js and PostgreSQL.</li>
                                            <li>Integrated third-party payment gateways ensuring secure transactions.</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section className="mb-8">
                                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <GraduationCap size={16} className="text-zinc-300" /> Education
                                </h3>
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-[#1e293b]">B.Sc. in Computer Science</h4>
                                        <span className="text-xs font-bold text-zinc-500">2015 - 2019</span>
                                    </div>
                                    <p className="text-sm text-zinc-700 mt-0.5">University of Lagos</p>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest mb-4">Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "AWS", "Docker", "Tailwind CSS"].map(skill => (
                                        <span key={skill} className="px-3 py-1 bg-zinc-50 text-zinc-700 text-xs font-semibold rounded-md border border-zinc-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
