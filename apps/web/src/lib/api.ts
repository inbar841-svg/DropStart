export const getApiBaseUrl = () => {
    if (typeof window === 'undefined') {
        // Server-side
        return process.env.API_BASE_URL_SERVER || 'http://api:3000';
    } else {
        // Client-side
        return process.env.NEXT_PUBLIC_API_BASE_URL_CLIENT || 'http://localhost:3001';
    }
};
