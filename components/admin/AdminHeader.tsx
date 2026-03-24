"use client";

import Image from "next/image";
import { Settings, Bell, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";

export function AdminHeader() {
    const { user, logout } = useAuth();

    return (
        <header className="h-16 border-b border-white/5 bg-[#1a1a1a] flex items-center justify-end px-6 gap-4 sticky top-0 z-40">
            {/* Notification & Tools */}
            <div className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-zinc-400 hover:text-white">
                    <Bell size={20} />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-zinc-400 hover:text-white">
                    <Settings size={20} />
                </button>
            </div>

            <div className="h-8 w-px bg-white/5 mx-2"></div>

            {/* Profile */}
            <div className="flex items-center gap-3 cursor-pointer">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-white leading-none mb-1">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-zinc-500 leading-none">{user?.email}</p>
                </div>
                <Image
                    src="/images/new_horizon_logo.png"
                    alt="Admin Avatar"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-contain border border-white/10 p-0.5 bg-white"
                />
            </div>

            {/* Logout */}
            <button
                onClick={logout}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-zinc-400 hover:text-red-500 ml-2"
            >
                <LogOut size={20} />
            </button>
        </header>
    );
}

