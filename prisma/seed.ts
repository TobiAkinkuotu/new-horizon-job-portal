import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database...");

    // Seed Jobs
    const jobs = await Promise.all([
        prisma.job.create({
            data: {
                title: "Senior Frontend Engineer",
                company: "TechFlow Systems",
                location: "Lagos, Nigeria (Remote)",
                type: "Full-time",
                salary: "$120k - $150k",
                status: "Active",
                applicants: 45,
                logo: "/images/techflow_logo.png",
                description: "We are looking for a Senior Frontend Engineer to build modern, scalable web interfaces."
            }
        }),
        prisma.job.create({
            data: {
                title: "Product Designer (UI/UX)",
                company: "Creative Pulse",
                location: "Abuja, Nigeria",
                type: "Full-time",
                salary: "$110k - $140k",
                status: "Active",
                applicants: 28,
                logo: "/images/creative_pulse_logo.png",
                description: "Design intuitive user experiences and beautiful interfaces for our core products."
            }
        }),
        prisma.job.create({
            data: {
                title: "Backend Developer (Node.js)",
                company: "Global Soft",
                location: "Lagos, Nigeria (Remote)",
                type: "Contract",
                salary: "$80 - $100 / hr",
                status: "Draft",
                applicants: 0,
                logo: "/images/global_soft_logo.png",
                description: "Develop robust microservices and maintain legacy backend architecture."
            }
        }),
    ]);

    console.log(`Created ${jobs.length} jobs.`);

    // Seed Talent Profiles
    const talent = await Promise.all([
        prisma.talentProfile.create({
            data: {
                name: "David Adeleke",
                title: "Senior Product Designer",
                location: "Lagos, Nigeria",
                experience: "8 years",
                skills: ["UI/UX", "Figma", "Prototyping", "Design Systems"],
                status: "Open to offers",
                avatar: "/images/avatar_male.png",
                matchScore: 94
            }
        }),
        prisma.talentProfile.create({
            data: {
                name: "Sarah Chen",
                title: "Frontend Engineer (React)",
                location: "Remote",
                experience: "5 years",
                skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
                status: "Actively looking",
                avatar: "/images/avatar_male.png",
                matchScore: 88
            }
        })
    ]);

    console.log(`Created ${talent.length} talent profiles.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
