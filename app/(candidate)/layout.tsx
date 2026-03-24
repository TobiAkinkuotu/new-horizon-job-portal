import { CandidateNavbar } from "@/components/layout/CandidateNavbar";

export default function CandidateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#f3f2ef]">
            <CandidateNavbar />
            <div className="pt-14">
                {children}
            </div>
        </div>
    );
}
