"use client";

import {
    User,
    Mail,
    MapPin,
    Briefcase,
    GraduationCap,
    Award,
    Plus,
    Edit3,
    ExternalLink,
    Github,
    Linkedin,
    Globe,
    Camera,
    Download,
    CheckCircle2,
    ChevronRight,
    TrendingUp
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
    const [isEditingHeader, setIsEditingHeader] = useState(false);

    const userData = {
        name: "Candidate User",
        title: "Senior Full-stack Developer",
        location: "Lagos, Nigeria",
        about: "Passionate software engineer with over 6 years of experience building scalable web applications. Expert in React, Node.js, and cloud architecture. Constantly learning and exploring new technologies to solve complex problems.",
        experience: [
            {
                id: "1",
                role: "Senior Frontend Developer",
                company: "TechFlow Systems",
                duration: "Jan 2022 - Present",
                location: "Lagos, Nigeria (Remote)",
                description: "Leading the frontend team in developing high-performance web applications using Next.js and Tailwind CSS."
            },
            {
                id: "2",
                role: "Software Engineer",
                company: "Global Soft",
                duration: "Jun 2019 - Dec 2021",
                location: "Enugu, Nigeria",
                description: "Developed and maintained several microservices using Node.js and PostgreSQL."
            }
        ],
        education: [
            {
                id: "1",
                degree: "B.Sc. in Computer Science",
                school: "University of Lagos",
                year: "2015 - 2019"
            }
        ],
        skills: ["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "AWS", "Docker", "Tailwind CSS"],
        connections: 452
    };

    return (
        <div className="min-h-screen bg-[#f3f2ef] pt-6 pb-20">
            <div className="max-w-[1128px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Main Content Area */}
                <main className="lg:col-span-8 space-y-6">

                    {/* Profile Header */}
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
                        <div className="h-40 bg-gradient-to-r from-primary/30 to-primary/10 relative">
                            <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md text-primary hover:bg-zinc-50 transition-colors">
                                <Camera size={20} />
                            </button>
                        </div>
                        <div className="px-6 pb-6">
                            <div className="relative flex justify-between items-end -mt-16 mb-4">
                                <div className="w-40 h-40 rounded-full border-4 border-white bg-white shadow-lg overflow-hidden relative group">
                                    <div className="w-full h-full bg-zinc-100 flex items-center justify-center relative">
                                        <Image src="/images/avatar_male.png" alt="Candidate User" fill className="object-cover group-hover:scale-110 transition-transform" />
                                    </div>
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                        <Camera size={24} className="text-white relative z-10" />
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Edit3 size={20} />
                                </button>
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-[#1e293b]">{userData.name}</h1>
                                <p className="text-lg text-zinc-600 font-medium mt-0.5">{userData.title}</p>
                                <p className="text-sm text-zinc-500 mt-2 flex items-center gap-1">
                                    <MapPin size={14} /> {userData.location}
                                    <span className="mx-2 text-zinc-300">•</span>
                                    <span className="text-primary font-bold hover:underline cursor-pointer">{userData.connections} connections</span>
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-6">
                                <button className="px-6 py-1.5 bg-primary text-[#1a1a1a] font-bold rounded-full hover:bg-primary/90 transition-all shadow-md shadow-primary/10">
                                    Open to work
                                </button>
                                <button className="px-6 py-1.5 border border-primary text-primary font-bold rounded-full hover:bg-primary/5 transition-all">
                                    Add profile section
                                </button>
                                <button className="px-6 py-1.5 border border-zinc-300 text-zinc-600 font-bold rounded-full hover:bg-zinc-50 transition-all">
                                    More
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-[#1e293b]">About</h2>
                            <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                <Edit3 size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                            {userData.about}
                        </p>
                    </div>

                    {/* Experience Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-[#1e293b]">Experience</h2>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Plus size={24} />
                                </button>
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Edit3 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-8">
                            {userData.experience.map((exp) => (
                                <div key={exp.id} className="flex gap-4">
                                    <div className="w-12 h-12 rounded bg-white border border-black/5 flex items-center justify-center flex-shrink-0 p-1">
                                        <Image
                                            src={exp.company === "TechFlow Systems" ? "/images/techflow_logo.png" : "/images/global_soft_logo.png"}
                                            alt={exp.company}
                                            width={40}
                                            height={40}
                                            className="object-contain"
                                        />
                                    </div>
                                    <div className="flex-1 pb-8 border-b border-black/5 last:border-0 last:pb-0">
                                        <h3 className="font-bold text-[#1e293b]">{exp.role}</h3>
                                        <p className="text-sm text-zinc-700">{exp.company}</p>
                                        <p className="text-xs text-zinc-500 mt-1">{exp.duration}</p>
                                        <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                                            <MapPin size={12} /> {exp.location}
                                        </p>
                                        <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-[#1e293b]">Education</h2>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Plus size={24} />
                                </button>
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Edit3 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {userData.education.map((edu) => (
                                <div key={edu.id} className="flex gap-4">
                                    <div className="w-12 h-12 rounded bg-zinc-50 border border-black/5 flex items-center justify-center flex-shrink-0">
                                        <GraduationCap size={24} className="text-zinc-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#1e293b]">{edu.school}</h3>
                                        <p className="text-sm text-zinc-700">{edu.degree}</p>
                                        <p className="text-xs text-zinc-500 mt-1">{edu.year}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-black/5 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-[#1e293b]">Skills</h2>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Plus size={24} />
                                </button>
                                <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500">
                                    <Edit3 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            {userData.skills.map((skill) => (
                                <div key={skill} className="flex items-center justify-between py-2 border-b border-black/5 group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="text-sm font-semibold text-[#1e293b]">{skill}</span>
                                    </div>
                                    <ChevronRight size={16} className="text-zinc-300" />
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-2 border border-primary text-primary text-sm font-bold rounded-full hover:bg-primary/5 transition-colors">
                            Show all {userData.skills.length} skills
                        </button>
                    </div>

                </main>

                {/* Sidebar */}
                <aside className="lg:col-span-4 space-y-6">

                    {/* Ad / Stats Card */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-sm font-bold text-[#1e293b]">Profile Strength</h3>
                                <p className="text-[10px] text-zinc-500 font-bold uppercase mt-1 tracking-wider italic">Expert</p>
                            </div>
                            <TrendingUp size={24} className="text-primary" />
                        </div>
                        <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden mb-4">
                            <div className="h-full bg-primary rounded-full w-[85%] shadow-[0_0_8px_rgba(251,190,21,0.5)]"></div>
                        </div>
                        <p className="text-xs text-zinc-600 leading-relaxed">
                            Your profile is <span className="text-[#1e293b] font-bold">85% complete</span>. Adding 5 more skills increases your visibility to recruiters by 2x.
                        </p>
                    </div>

                    {/* Public Profile & URL */}
                    <div className="bg-white rounded-xl shadow-sm border border-black/5">
                        <div className="p-4 border-b border-black/5">
                            <div className="flex justify-between items-center">
                                <h3 className="text-sm font-bold text-[#1e293b]">Public profile & URL</h3>
                                <Edit3 size={16} className="text-zinc-400 cursor-pointer" />
                            </div>
                            <p className="text-xs text-zinc-500 mt-1 truncate">www.newhorizon.com/in/candidate-user</p>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-sm font-bold text-[#1e293b]">Add profile in another language</h3>
                                <Plus size={20} className="text-zinc-500 cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    {/* Personal Info / Links */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5">
                        <h3 className="text-sm font-bold text-[#1e293b] mb-4">Social Profiles</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                                    <Github size={18} />
                                </div>
                                <span className="text-xs font-semibold text-zinc-600 group-hover:text-primary transition-colors">github.com/candidate</span>
                            </div>
                            <div className="flex items-center gap-3 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors">
                                    <Linkedin size={18} />
                                </div>
                                <span className="text-xs font-semibold text-zinc-600 group-hover:text-blue-600 transition-colors">linkedin.com/in/candidate</span>
                            </div>
                            <div className="flex items-center gap-3 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:text-green-600 transition-colors">
                                    <Globe size={18} />
                                </div>
                                <span className="text-xs font-semibold text-zinc-600 group-hover:text-green-600 transition-colors">portfolio.dev</span>
                            </div>
                        </div>
                    </div>

                    {/* Resume Card */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-black/5 bg-gradient-to-br from-white to-primary/5">
                        <div className="flex items-center gap-2 mb-4">
                            <Award size={20} className="text-primary font-bold" />
                            <h3 className="text-sm font-bold text-[#1e293b]">Resume Builder</h3>
                        </div>
                        <p className="text-xs text-zinc-600 mb-6">Create a professional resume from your profile in seconds.</p>
                        <button className="w-full py-2 bg-[#1e293b] text-white text-xs font-bold rounded-full hover:bg-[#1e293b]/90 transition-colors flex items-center justify-center gap-2">
                            <Download size={14} />
                            Generate Resume
                        </button>
                    </div>

                </aside>

            </div>
        </div>
    );
}
