"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated" && !pathname.includes("/login")) {
      router.push("/login"); // or /secure-admin/login
    }
    
    // Check for EMPLOYER role if session exists
    if (session?.user && (session.user as any).role !== "EMPLOYER" && pathname.startsWith("/secure-admin")) {
        // Redirect to homepage if they try to access admin without being employer
        // router.push("/"); 
    }
  }, [status, session, pathname, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}
