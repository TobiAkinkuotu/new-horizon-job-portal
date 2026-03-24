"use client";

import {
    User,
    Bell,
    Shield,
    Globe,
    Palette,
    Mail,
    Lock,
    ChevronRight,
    Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";

export default function SettingsPage() {
    const { user } = useAuth();
    const [saved, setSaved] = useState(false);
    const [profile, setProfile] = useState({
        name: user ? `${user.firstName} ${user.lastName}` : "Admin User",
        email: user?.email || "admin@newhorizon.com"
    });

    const [notifs, setNotifs] = useState(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("nh_admin_settings");
            return stored ? JSON.parse(stored).notifs : {
                newApp: true,
                reminders: true,
                marketing: false
            };
        }
        return { newApp: true, reminders: true, marketing: false };
    });

    const handleSave = () => {
        setSaved(true);
        localStorage.setItem("nh_admin_settings", JSON.stringify({ notifs, profile }));
        setTimeout(() => setSaved(false), 2000);
    };

    const toggleNotif = (key: keyof typeof notifs) => {
        setNotifs((prev: typeof notifs) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="p-8 space-y-8 bg-[#fdfdfd] min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">Admin Settings</h1>
                    <p className="text-zinc-500 text-sm mt-1">Configure your recruitment portal and account preferences.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-8 py-3 bg-[#1a1a1a] text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
                >
                    {saved ? <Check size={20} /> : "Save Changes"}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Navigation */}
                <aside className="lg:col-span-3 space-y-2">
                    {[
                        { label: "Account info", icon: User, active: true },
                        { label: "Notifications", icon: Bell },
                        { label: "Security", icon: Shield },
                        { label: "External Integrations", icon: Globe },
                        { label: "Appearance", icon: Palette },
                    ].map((item) => (
                        <button
                            key={item.label}
                            className={cn(
                                "w-full flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition-all group",
                                item.active
                                    ? "bg-[#fbbe15] text-[#1a1a1a] shadow-md shadow-amber-500/10"
                                    : "text-zinc-500 hover:bg-zinc-50 hover:text-[#1e293b]"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon size={18} className={item.active ? "text-[#1a1a1a]" : "text-zinc-400 group-hover:text-[#1e293b]"} />
                                {item.label}
                            </div>
                            <ChevronRight size={16} className={cn("transition-transform", item.active ? "rotate-90" : "")} />
                        </button>
                    ))}
                </aside>

                {/* Main Content */}
                <main className="lg:col-span-9 space-y-6">
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-black/5">
                            <h3 className="text-lg font-bold text-[#1e293b]">Personal Information</h3>
                            <p className="text-zinc-500 text-xs mt-1">Update your professional profile and email address.</p>
                        </div>
                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Full Name</label>
                                <input
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-zinc-50 border border-black/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#fbbe15]/20 outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Email Address</label>
                                <input
                                    value={profile.email}
                                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                    className="w-full px-4 py-3 bg-zinc-50 border border-black/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#fbbe15]/20 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-black/5">
                            <h3 className="text-lg font-bold text-[#1e293b]">Notification Preferences</h3>
                            <p className="text-zinc-500 text-xs mt-1">Control how you stay updated on candidate applications.</p>
                        </div>
                        <div className="p-8 space-y-6">
                            {[
                                { id: 'newApp' as const, title: "New Application", desc: "Get an email whenever a candidate applies for an active job." },
                                { id: 'reminders' as const, title: "Interview Reminders", desc: "Automated alerts 2 hours before scheduled candidate calls." },
                                { id: 'marketing' as const, title: "Marketing Insights", desc: "Weekly summaries of platform hiring trends." },
                            ].map((opt) => (
                                <div key={opt.id} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-[#1e293b] text-sm">{opt.title}</p>
                                        <p className="text-zinc-400 text-xs mt-0.5">{opt.desc}</p>
                                    </div>
                                    <div
                                        onClick={() => toggleNotif(opt.id)}
                                        className={cn(
                                            "w-12 h-6 rounded-full relative p-1 cursor-pointer transition-all shadow-inner",
                                            notifs[opt.id] ? "bg-[#fbbe15]" : "bg-zinc-200"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-4 h-4 bg-white rounded-full absolute transition-all",
                                            notifs[opt.id] ? "right-1" : "left-1"
                                        )}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-rose-50 rounded-3xl border border-rose-100 p-8 flex items-center justify-between">
                        <div>
                            <h3 className="text-rose-700 font-bold">Delete Account</h3>
                            <p className="text-rose-600/60 text-xs mt-1">Once you delete your recruiter account, there is no going back.</p>
                        </div>
                        <button className="px-6 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20">
                            Deactivate
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}
