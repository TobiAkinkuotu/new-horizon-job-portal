export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Internship';

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: JobType;
    department: string;
    salary: string;
    postedAt: string;
    logo?: string;
    description: string;
    responsibilities: string[];
    requirements: string[];
    benefits: string[];
    applicantsCount?: number;
}

export interface CandidateInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedinUrl?: string;
    portfolioUrl?: string;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    fieldOfStudy: string;
    startYear: string;
    endYear: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
}

export interface JobApplication {
    jobId: string;
    candidateInfo: CandidateInfo;
    education: Education[];
    experience: Experience[];
    skills: string[];
    resumeUrl?: string;
    coverLetter?: string;
}
