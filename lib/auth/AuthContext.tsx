"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { signOutAction } from "@/app/actions/auth-actions";

// Forced recompile to resolve Turbopack HMR glitch

interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: "super_admin" | "recruiter" | "candidate";
    appliedJobs: string[]; // List of Job IDs
    savedJobs: string[];   // List of Job IDs
    image?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string, role?: User["role"]) => Promise<void>;
    register: (firstName: string, lastName: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    toggleSaveJob: (jobId: string) => void;
    applyToJob: (jobId: string, jobTitle: string, company: string) => void;
    withdrawApplication: (jobId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const { data: session, status } = useSession();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (status === "loading") {
            setIsLoading(true);
            return;
        }

        if (session?.user) {
            // Bridge NextAuth session to our User object
            const fullName = session.user.name || "";
            const [firstName, ...lastNames] = fullName.split(" ");
            
            setUser({
                id: (session.user as any).id || "unknown",
                firstName: firstName || "User",
                lastName: lastNames.join(" ") || "",
                email: session.user.email || "",
                role: (session.user as any).role?.toLowerCase() === "employer" ? "recruiter" : "candidate" as any,
                appliedJobs: [], // This will eventually be fetched from DB
                savedJobs: [],
                image: session.user.image || undefined
            });
        } else {
            setUser(null);
        }
        setIsLoading(false);
    }, [session, status]);

    const login = async (email: string, password: string) => {
        // Real login should go through handlers/signIn
        // For now, we point to the OAuth flow or a future credential provider
        throw new Error("Standard login is handled via Google OAuth. Please use the Google sign-in button.");
    };

    const register = async () => {
        throw new Error("Registration is handled via Google OAuth.");
    };

    const logout = async () => {
        setUser(null);
        // Nuclear clear of all client storage
        localStorage.clear();
        sessionStorage.clear();
        
        await signOutAction();
        
        // Force a hard reload to the login page to bust all caches
        window.location.href = `/login?logout=success&t=${Date.now()}`;
    };

    const toggleSaveJob = (jobId: string) => {
        if (!user) return;
        const newSavedJobs = user.savedJobs.includes(jobId)
            ? user.savedJobs.filter(id => id !== jobId)
            : [...user.savedJobs, jobId];

        const updatedUser = { ...user, savedJobs: newSavedJobs };
        setUser(updatedUser);
        localStorage.setItem("nh_user", JSON.stringify(updatedUser));
    };

    const applyToJob = (jobId: string, jobTitle: string, company: string) => {
        if (!user || user.appliedJobs.includes(jobId)) return;

        // 1. Update User State
        const updatedUser = { ...user, appliedJobs: [...user.appliedJobs, jobId] };
        setUser(updatedUser);
        localStorage.setItem("nh_user", JSON.stringify(updatedUser));

        // 2. Update Global Store (for Recruiters)
        const apps = localStorage.getItem("nh_applications");
        const allApps = apps ? JSON.parse(apps) : [];
        const newApp = {
            id: `APP-${Math.floor(Math.random() * 9000) + 1000}`,
            candidateId: user.id,
            candidateName: `${user.firstName} ${user.lastName}`,
            jobId,
            jobTitle,
            company,
            status: "In Review",
            date: "Just now",
            avatar: "/images/avatar_male.png"
        };
        localStorage.setItem("nh_applications", JSON.stringify([newApp, ...allApps]));
    };

    const withdrawApplication = (jobId: string) => {
        if (!user) return;

        // 1. Update User State
        const updatedUser = {
            ...user,
            appliedJobs: user.appliedJobs.filter(id => id !== jobId)
        };
        setUser(updatedUser);
        localStorage.setItem("nh_user", JSON.stringify(updatedUser));

        // 2. Update Global Store
        const apps = localStorage.getItem("nh_applications");
        if (apps) {
            const allApps = JSON.parse(apps).filter((a: any) => !(a.jobId === jobId && a.candidateId === user.id));
            localStorage.setItem("nh_applications", JSON.stringify(allApps));
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout, toggleSaveJob, applyToJob, withdrawApplication }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
