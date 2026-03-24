export const setAuthToken = (token: string) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('nh_token', token);
    }
};

export const setAdminUser = (admin: any) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('nh_admin', JSON.stringify(admin));
    }
};

export const setUserAuthToken = (token: string) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('nh_user_token', token);
    }
};

export const setUser = (user: any) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('nh_user', JSON.stringify(user));
    }
};
