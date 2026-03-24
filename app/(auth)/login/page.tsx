export const dynamic = "force-dynamic";
export const revalidate = 0;

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { googleSignIn } from "@/app/actions/auth-actions";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await auth();
  
  if (session) {
    redirect("/");
  }

  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col items-center text-center mb-10">
        <Link href="/" className="mb-8 p-3 hover:bg-zinc-50 rounded-full transition-colors self-start -ml-4">
          <ArrowLeft size={20} className="text-zinc-400" />
        </Link>
        <Image src="/images/new_horizon_logo.png" alt="New Horizon" width={60} height={60} className="mb-6" />
        <h1 className="text-3xl font-black tracking-tight text-[#1e293b]">Welcome Back</h1>
        <p className="text-zinc-500 font-medium mt-2">Sign in to continue your professional journey.</p>
      </div>

      <div className="space-y-4">
        {/* Server Action form - required for Auth.js v5 to generate CSRF-safe redirect */}
        <form action={googleSignIn}>
          <button
            type="submit"
            className="w-full h-14 bg-white border border-black/10 rounded-2xl flex items-center justify-center gap-4 hover:border-amber-500 hover:bg-amber-50/20 transition-all group"
          >
            <Image src="https://authjs.dev/img/providers/google.svg" alt="Google" width={24} height={24} />
            <span className="text-sm font-bold text-[#1e293b] group-hover:text-amber-600">Continue with Google</span>
          </button>
        </form>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-black/5"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-300">Or</span>
          </div>
        </div>

        <button
          disabled
          className="w-full h-14 bg-zinc-50 border border-black/5 rounded-2xl flex items-center justify-center gap-4 text-zinc-400 cursor-not-allowed"
        >
          <Mail size={20} />
          <span className="text-sm font-bold">Email (Coming Soon)</span>
        </button>
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-zinc-400 font-medium">
          New to the platform? <Link href="/jobs" className="text-amber-500 font-bold hover:underline">Browse Jobs</Link>
        </p>
      </div>
    </div>
  );
}
