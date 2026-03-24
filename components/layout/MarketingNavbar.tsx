"use client";

import Link from "next/link";
import Image from "next/image";
import { User, LogOut } from "lucide-react";
import { useSession } from "next-auth/react";
import { useAuth } from "@/lib/auth/AuthContext";

export function MarketingNavbar() {
  const { data: session } = useSession();
  const { logout } = useAuth();

  return (
    <nav className="border-b border-gray-100 bg-white/90 backdrop-blur-xl sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/images/new_horizon_logo.png" alt="New Horizon" width={40} height={40} className="object-contain" />
          <span className="text-xl font-bold tracking-tighter text-[#1e293b] font-sans">New Horizon</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest text-zinc-500">
          <Link href="/jobs" className="hover:text-amber-500 transition-colors">Find Jobs</Link>
          <Link href="/companies" className="hover:text-amber-500 transition-colors">Companies</Link>
          <Link href="/about" className="hover:text-amber-500 transition-colors">Career Advice</Link>
        </div>
        <div className="flex items-center gap-6">
          {!session?.user ? (
            <>
              <Link href="/secure-admin/login" className="text-xs font-black uppercase tracking-widest text-[#1e293b] hover:text-amber-500 transition-colors">Employer Login</Link>
              <Link href="/login" className="px-6 py-2.5 bg-[#1a1a1a] text-white rounded-xl font-bold shadow-xl shadow-black/10 hover:bg-black transition-all text-xs">
                Sign In
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Welcome back,</p>
                <p className="text-sm font-bold text-[#1e293b]">{session.user.name?.split(' ')[0]}</p>
              </div>
              <Link 
                href="/my-applications" 
                title={session.user.email || ""}
                className="w-10 h-10 rounded-full border-2 border-amber-500/20 flex items-center justify-center bg-zinc-50 group hover:border-amber-500 transition-all"
              >
                {session.user.image ? (
                  <Image src={session.user.image} alt="Profile" width={40} height={40} className="rounded-full" />
                ) : (
                  <User className="text-zinc-400 group-hover:text-amber-500" size={20} />
                )}
              </Link>
              <button 
                onClick={() => logout()}
                className="p-2.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Log Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
