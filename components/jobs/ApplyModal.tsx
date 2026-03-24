"use client";

import { useState } from "react";
import {
    X,
    ChevronRight,
    ArrowLeft,
    CheckCircle2,
    FileText,
    User,
    Mail,
    Phone,
    Loader2,
    Plus
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/AuthContext";

interface ApplyModalProps {
    job: {
        id: string;
        title: string;
        company: string;
        logo: string;
    };
    onClose: () => void;
}

export function ApplyModal({ job, onClose }: ApplyModalProps) {
    const { user, applyToJob } = useAuth();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else handleSubmit();
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        applyToJob(job.id, job.title, job.company);
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-md p-8 text-center shadow-2xl relative">
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
                        <X size={20} />
                    </button>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} className="text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#1e293b] mb-2">Application Sent!</h2>
                    <p className="text-zinc-500 mb-8">Your application for <span className="font-bold text-[#1e293b]">{job.title}</span> at <span className="font-bold text-[#1e293b]">{job.company}</span> has been submitted successfully.</p>
                    <button
                        onClick={onClose}
                        className="w-full py-3 bg-[#1e293b] text-white font-bold rounded-xl hover:bg-[#1e293b]/90 transition-colors"
                    >
                        Return to Job Feed
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-6 border-b border-black/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg border border-black/5 flex items-center justify-center p-1">
                            <Image src={job.logo} alt={job.company} width={32} height={32} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-[#1e293b] leading-tight">Apply to {job.company}</h2>
                            <p className="text-xs text-zinc-500">{job.title}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="h-1 w-full bg-zinc-100">
                    <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${(step / 3) * 100}%` }}
                    ></div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    {step === 1 && (
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-[#1e293b]">Contact Info</h3>
                            <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl border border-primary/10">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-primary/20">
                                    <Image src="/images/avatar_male.png" alt="User" width={48} height={48} />
                                </div>
                                <div>
                                    <p className="font-bold text-[#1e293b]">{user?.firstName} {user?.lastName}</p>
                                    <p className="text-xs text-zinc-500">Senior Software Engineer</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Email</label>
                                    <div className="flex items-center gap-2 p-3 bg-zinc-50 border border-black/5 rounded-lg text-sm text-zinc-600">
                                        <Mail size={16} /> {user?.email}
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Phone Number</label>
                                    <div className="flex items-center gap-2 p-3 bg-white border border-black/10 rounded-lg text-sm transition-focus focus-within:ring-2 focus-within:ring-primary/50">
                                        <Phone size={16} className="text-zinc-400" />
                                        <input type="tel" defaultValue="+234 800 000 0000" className="bg-transparent border-none p-0 w-full focus:ring-0" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-[#1e293b]">Resume</h3>
                            <p className="text-sm text-zinc-500">Select a resume to use for this application.</p>

                            <div className="space-y-3">
                                <div className="p-4 border-2 border-primary bg-primary/5 rounded-xl flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#1e293b] text-sm">New_Horizon_Resume.pdf</p>
                                            <p className="text-[10px] text-zinc-500">Generated from profile • March 2, 2026</p>
                                        </div>
                                    </div>
                                    <div className="w-5 h-5 rounded-full border-4 border-primary bg-white"></div>
                                </div>

                                <div className="p-4 border border-black/10 bg-white rounded-xl flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 text-zinc-400 group-hover:text-zinc-600 transition-colors">
                                        <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center">
                                            <Plus size={24} />
                                        </div>
                                        <p className="font-bold text-sm">Upload new resume</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-[#1e293b]">Additional Questions</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#1e293b]">How many years of experience do you have with Next.js?</label>
                                    <input
                                        type="number"
                                        className="w-full bg-white border border-black/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/50 transition-all"
                                        defaultValue="4"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#1e293b]">Are you comfortable working in a hybrid environment in Lagos?</label>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="hybrid" className="text-primary focus:ring-primary" defaultChecked />
                                            <span className="text-sm">Yes</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="hybrid" className="text-primary focus:ring-primary" />
                                            <span className="text-sm">No</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-black/5 bg-zinc-50/50 flex justify-between items-center">
                    <button
                        onClick={handleBack}
                        className={cn(
                            "flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-700 transition-colors",
                            step === 1 && "invisible"
                        )}
                    >
                        <ArrowLeft size={18} />
                        Back
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={isSubmitting}
                        className="px-8 py-2.5 bg-[#1e293b] text-white font-bold rounded-full hover:bg-[#1e293b]/90 transition-all flex items-center gap-2 shadow-lg shadow-black/10 disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                {step === 3 ? "Submit Application" : "Next"}
                                {step < 3 && <ChevronRight size={18} />}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
