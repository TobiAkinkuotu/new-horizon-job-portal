"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
    LayoutDashboard,
    Briefcase,
    FileEdit,
    Building2,
    Users,
    BarChart3,
    Settings,
    ChevronLeft,
    ChevronRight,
    Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
    label: string;
    href: string;
    icon: any;
};

const adminNavItems: NavItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/secure-admin/dashboard" },
    { icon: Briefcase, label: "Job Postings", href: "/secure-admin/job-postings" },
    { icon: FileEdit, label: "Applications", href: "/secure-admin/applications" },
    { icon: Calendar, label: "Interviews", href: "/secure-admin/interviews" },
    { icon: Building2, label: "Companies", href: "/secure-admin/companies" },
    { icon: Users, label: "Candidates", href: "/secure-admin/candidates" },
    { icon: BarChart3, label: "Analytics", href: "/secure-admin/analytics" },
    { icon: Settings, label: "Settings", href: "/secure-admin/settings" },
];

interface AdminSidebarProps {
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export function AdminSidebar({ isCollapsed, onToggleCollapse }: AdminSidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "hidden md:flex flex-col justify-between min-h-screen border-r border-white/5 bg-[#1a1a1a] transition-[width] duration-300 sticky top-0 h-screen",
                isCollapsed ? "w-[80px] px-3 items-center" : "w-[240px] p-6"
            )}
        >
            <div className={cn("flex flex-col gap-6", isCollapsed ? "w-full items-center" : "")}>
                {/* Logo + Collapse Toggle */}
                <div className={cn(
                    "flex items-center",
                    isCollapsed ? "justify-center" : "justify-between"
                )}>
                    <Link
                        href="/"
                        className={cn(
                            "flex items-center gap-2 py-2",
                            isCollapsed ? "justify-center" : ""
                        )}
                    >
                        <Image
                            src="/images/new_horizon_logo.png"
                            alt="New Horizon"
                            width={40}
                            height={40}
                            className="h-8 w-8 object-contain"
                            priority
                        />
                        {!isCollapsed && (
                            <span
                                className="text-lg text-white font-bold tracking-tight"
                            >
                                New Horizon
                            </span>
                        )}
                    </Link>

                    {!isCollapsed && (
                        <button
                            onClick={onToggleCollapse}
                            className="w-8 h-8 flex items-center justify-center bg-[#2a2a2a] text-zinc-400 hover:text-white transition-all rounded-lg"
                        >
                            <ChevronLeft size={16} />
                        </button>
                    )}
                </div>

                {/* Navigation */}
                <nav className={cn("flex flex-col gap-1 mt-4", isCollapsed ? "w-full" : "")}>
                    {adminNavItems.map((item) => {
                        const isActive = item.href === "/secure-admin"
                            ? pathname === "/secure-admin"
                            : pathname?.startsWith(item.href);

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3.5 p-3 rounded-lg text-[15px] font-medium transition-colors",
                                    isActive
                                        ? "text-[#fbbe15] bg-white/5"
                                        : "text-white hover:bg-white/5",
                                    isCollapsed ? "justify-center py-3" : ""
                                )}
                                title={isCollapsed ? item.label : undefined}
                            >
                                <item.icon
                                    size={22}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    className="flex-shrink-0"
                                />
                                {!isCollapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Collapse Toggle for Collapsed State */}
            {isCollapsed && (
                <button
                    onClick={onToggleCollapse}
                    className="w-10 h-10 flex items-center justify-center bg-[#2a2a2a] text-[#fbbe15] transition-all rounded-xl mt-auto shadow-xl"
                >
                    <ChevronRight size={20} />
                </button>
            )}
        </aside>
    );
}
