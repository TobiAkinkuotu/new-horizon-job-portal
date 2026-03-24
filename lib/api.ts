// Utility functions for interacting with the backend API

export const fetchJobs = async () => {
    try {
        const response = await fetch('/api/jobs');
        if (!response.ok) throw new Error('Failed to fetch jobs');
        return await response.json();
    } catch (error) {
        console.error("Error fetching jobs:", error);
        return [];
    }
};

export const fetchJobById = async (id: string) => {
    try {
        const response = await fetch(`/api/jobs/${id}`);
        if (!response.ok) throw new Error('Failed to fetch job');
        return await response.json();
    } catch (error) {
        console.error(`Error fetching job ${id}:`, error);
        return null;
    }
};

export const createJob = async (jobData: any) => {
    try {
        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error('Failed to create job');
        return await response.json();
    } catch (error) {
        console.error("Error creating job:", error);
        throw error;
    }
};

export const updateJob = async (id: string, jobData: any) => {
    try {
        const response = await fetch(`/api/jobs/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error('Failed to update job');
        return await response.json();
    } catch (error) {
        console.error(`Error updating job ${id}:`, error);
        throw error;
    }
};

export const deleteJob = async (id: string) => {
    try {
        const response = await fetch(`/api/jobs/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete job');
        return await response.json();
    } catch (error) {
        console.error(`Error deleting job ${id}:`, error);
        throw error;
    }
};
