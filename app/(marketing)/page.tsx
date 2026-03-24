"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Briefcase,
  MapPin,
  ArrowRight,
  Star,
  Building2,
  Globe,
  Palette,
  Megaphone,
  BarChart3,
  User
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { name: "Engineering", icon: Globe, count: "840+", color: "bg-blue-50 text-blue-600" },
  { name: "Design", icon: Palette, count: "420+", color: "bg-purple-50 text-purple-600" },
  { name: "Marketing", icon: Megaphone, count: "310+", color: "bg-rose-50 text-rose-600" },
  { name: "Sales", icon: BarChart3, count: "180+", color: "bg-amber-50 text-amber-600" },
];

const COMPANIES_MARQUEE = [
  { name: "Linear", logo: "/images/techflow_logo.png" },
  { name: "Vercel", logo: "/images/techflow_logo.png" },
  { name: "Notion", logo: "/images/techflow_logo.png" },
  { name: "Figma", logo: "/images/techflow_logo.png" },
  { name: "Stripe", logo: "/images/techflow_logo.png" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFF] font-sans text-[#1E293B]">

      {/* Modern Hero Section */}
      <header className="relative bg-white pt-12 pb-48 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-amber-500/5 to-transparent rounded-full blur-3xl -z-10"></div>

        <div className="max-w-6xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-[#fbbe15]/10 text-[#1a1a1a] border border-amber-500/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-10 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
            Building the next generation of talent
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9] text-[#1e293b]">
            Elevate your <br />
            <span className="text-amber-500 drop-shadow-sm">professional path.</span>
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
            New Horizon connects ambitious professionals with the world&apos;s most innovative companies. Start your journey today.
          </p>

          {/* Premium Search Bar */}
          <div className="max-w-4xl mx-auto bg-white p-3 rounded-[2.5rem] border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-6 py-4 gap-4 bg-zinc-50 rounded-[2rem] border border-transparent focus-within:border-amber-500/20 transition-all">
              <Search className="text-zinc-400" size={22} />
              <input
                type="text"
                placeholder="Ex. Senior Software Engineer"
                className="w-full bg-transparent outline-none font-bold placeholder:text-zinc-300 text-[#1e293b]"
              />
            </div>
            <div className="flex-1 flex items-center px-6 py-4 gap-4 bg-zinc-50 rounded-[2rem] border border-transparent focus-within:border-amber-500/20 transition-all">
              <MapPin className="text-zinc-400" size={22} />
              <input
                type="text"
                placeholder="Lagos, or Remote"
                className="w-full bg-transparent outline-none font-bold placeholder:text-zinc-300 text-[#1e293b]"
              />
            </div>
            <button className="px-12 py-4 bg-[#1a1a1a] text-white rounded-[2rem] font-bold text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-black/20">
              Search
            </button>
          </div>
        </div>
      </header>

      {/* Trust Section / Marquee */}
      <section className="bg-white pb-32">
        <div className="max-w-4xl mx-auto px-6 text-center mb-12">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Powering Recruitment For</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          {COMPANIES_MARQUEE.map((c, i) => (
            <div key={i} className="flex items-center gap-2 group cursor-pointer">
              <Building2 size={24} />
              <span className="text-lg font-black tracking-tighter group-hover:text-primary transition-colors">{c.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-zinc-50/50 py-32 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-[#1e293b] tracking-tight mb-4">Explore by Category</h2>
            <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm hover:translate-y-[-8px] transition-all duration-500 group cursor-pointer outline outline-2 outline-transparent hover:outline-amber-500/10 hover:shadow-xl">
                <div className={cn("w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 shadow-inner", cat.color)}>
                  <cat.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1e293b] mb-2">{cat.name}</h3>
                <p className="text-zinc-400 font-bold text-xs uppercase tracking-widest">{cat.count} Active Jobs</p>
                <div className="mt-6 pt-6 border-t border-black/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-black text-amber-500 uppercase">Explore Now</span>
                  <ArrowRight size={16} className="text-amber-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#1e293b]">Curated Opportunities</h2>
            <p className="text-zinc-500 font-medium mt-2">The latest openings from our highest-rated partners.</p>
          </div>
          <Link href="/jobs" className="flex items-center gap-3 px-8 py-3 bg-white border border-black/10 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-amber-500 hover:text-amber-500 transition-all shadow-sm">
            View All Jobs
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Senior UI Designer", company: "Linear", location: "Global (Remote)", type: "Full-time", salary: "$120k+" },
            { title: "Software Engineer", company: "Vercel", location: "San Francisco, CA", type: "Full-time", salary: "$160k+" },
            { title: "Product Manager", company: "Notion", location: "New York, NY", type: "Remote", salary: "$140k+" },
          ].map((job, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                <div className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center text-zinc-300 hover:text-amber-500 transition-colors bg-white">
                  <Star size={18} />
                </div>
              </div>

              <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center border border-black/5 overflow-hidden mb-8">
                <Building2 className="text-zinc-400" size={28} />
              </div>

              <h3 className="text-xl font-bold text-[#1e293b] group-hover:text-amber-600 transition-colors mb-2">{job.title}</h3>
              <div className="flex items-center gap-3 mb-8">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{job.company}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{job.location}</span>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-black/5">
                <span className="text-sm font-black text-emerald-600">{job.salary}</span>
                <span className="px-4 py-1.5 bg-zinc-50 text-zinc-400 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">{job.type}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recruiter CTA */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-[#1a1a1a] rounded-[3rem] p-12 md:p-24 text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

          <div className="max-w-xl relative z-10 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Hiring on <span className="text-amber-500">New Horizon?</span></h2>
            <p className="text-lg text-zinc-400 font-medium leading-relaxed mb-10">
              Reach out to the most talented professionals in the industry. Post your job openings and find your next star hire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/secure-admin/login" className="px-10 py-5 bg-[#fbbe15] text-[#1a1a1a] rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all text-center">
                Post a Job Now
              </Link>
              <Link href="/about" className="px-10 py-5 bg-white/10 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all text-center border border-white/10">
                Recruiter Solutions
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative z-10 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-105">
            <Image src="/images/techflow_logo.png" alt="Hiring" width={300} height={300} className="object-contain" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0b0b] text-zinc-500 py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 text-white mb-10">
                <Image src="/images/new_horizon_logo.png" alt="New Horizon" width={40} height={40} className="object-contain" />
                <span className="text-2xl font-black tracking-tighter">New Horizon</span>
              </div>
              <p className="max-w-xs leading-relaxed text-zinc-400 font-medium mb-10">
                The premium employment platform for modern professionals and world-class companies.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"><Globe size={18} /></div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"><Star size={18} /></div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Search</h4>
              <ul className="space-y-6 text-sm font-bold">
                <li><Link href="/jobs" className="hover:text-amber-500 transition-colors">Browse Jobs</Link></li>
                <li><Link href="/companies" className="hover:text-amber-500 transition-colors">Top Companies</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Salary Data</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Support</h4>
              <ul className="space-y-6 text-sm font-bold">
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Status Page</Link></li>
                <li><Link href="/about" className="hover:text-amber-500 transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Legal</h4>
              <ul className="space-y-6 text-sm font-bold">
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] pt-12 border-t border-white/5 gap-6">
            <p>&copy; 2026 New Horizon Platform. All Rights Reserved.</p>
            <div className="flex gap-10">
              <span className="hover:text-white cursor-pointer">Lagos, Nigeria</span>
              <span className="text-white">EN-US</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

