"use client";

import { Search, Home, Users, Briefcase, MessageSquare, Bell, User, Grid, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useAuth } from "@/lib/auth/AuthContext";

export function CandidateNavbar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const { logout } = useAuth();

    const navItems = [
        { icon: <Home size={22} />, label: "Home", href: "/" },
        { icon: <Users size={22} />, label: "My Network", href: "/network" },
        { icon: <Briefcase size={22} />, label: "Jobs", href: "/jobs" },
        { icon: <MessageSquare size={22} />, label: "Messaging", href: "/messages" },
        { icon: <Bell size={22} />, label: "Notifications", href: "/notifications" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-black/10 z-50 shadow-sm">
            <div className="max-w-[1128px] mx-auto px-4 h-full flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1">
                    <Link href="/" className="flex-shrink-0">
                        <Image src="/images/new_horizon_logo.png" alt="Logo" width={32} height={32} />
                    </Link>
                    <div className="relative max-w-[280px] w-full hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-[#edf3f8] border-none rounded py-1.5 pl-10 text-sm focus:ring-0 transition-all font-sans"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center min-w-[80px] h-14 text-zinc-500 hover:text-[#1e293b] transition-colors relative group",
                                pathname === item.href && "text-[#1e293b]"
                            )}
                        >
                            <div className="relative">
                                {item.icon}
                                {item.label === "Notifications" && (
                                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[10px] flex items-center justify-center rounded-full border border-white font-bold">3</span>
                                )}
                            </div>
                            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
                            {pathname === item.href ? (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1e293b]"></div>
                            ) : (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1e293b] scale-x-0 group-hover:scale-x-100 transition-transform origin-center"></div>
                            )}
                        </Link>
                    ))}

                    <div className="h-10 w-px bg-black/10 mx-2 hidden sm:block"></div>

                    <Link 
                        href="/profile" 
                        title={session?.user?.email || ""}
                        className="flex flex-col items-center justify-center min-w-[80px] h-14 text-zinc-500 hover:text-[#1e293b] group"
                    >
                        <div className="w-6 h-6 rounded-full bg-zinc-200 overflow-hidden border border-black/5">
                            {session?.user?.image ? (
                                <Image src={session.user.image} alt="User" width={24} height={24} />
                            ) : (
                                <User size={24} className="text-zinc-500" />
                            )}
                        </div>
                        <span className="text-[10px] mt-1 font-medium flex items-center">Me ▼</span>
                    </Link>

                    <Link href="/secure-admin" className="flex flex-col items-center justify-center min-w-[80px] h-14 text-zinc-500 hover:text-[#1e293b] group hidden md:flex">
                        <Grid size={22} />
                        <span className="text-[10px] mt-1 font-medium">Business ▼</span>
                    </Link>

                    <button 
                        onClick={() => logout()}
                        className="flex flex-col items-center justify-center min-w-[80px] h-14 text-zinc-500 hover:text-red-600 transition-colors group"
                        title="Log Out"
                    >
                        <LogOut size={22} />
                        <span className="text-[10px] mt-1 font-medium">Log Out</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
