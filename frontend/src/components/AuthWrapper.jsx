import { useAuth, useUser } from '@clerk/clerk-react';
import { useEffect } from 'react';
import axios from 'axios';

export function AuthWrapper({ children }) {
    const { isLoaded, userId, getToken } = useAuth();
    const { user } = useUser();

    useEffect(() => {
        if (!isLoaded || !userId) return;

        // Configure axios to always include Clerk headers
        axios.interceptors.request.use(async (config) => {
            const token = await getToken();
            config.headers['x-clerk-user-id'] = userId;
            config.headers['x-clerk-user-email'] = user.emailAddresses[0]?.emailAddress;
            config.headers['x-clerk-user-name'] = user.fullName;
            config.headers['x-clerk-user-phone'] = user.phoneNumbers[0]?.phoneNumber;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        // Sync Clerk user with backend
        async function syncUser() {
            try {
                await axios.post('/api/auth/sync');
                console.log('User synced with backend');
            } catch (error) {
                console.error('Error syncing user:', error);
            }
        }

        syncUser();
    }, [isLoaded, userId, user, getToken]);

    if (!isLoaded) {
        return <div>Loading...</div>;
    }

    return children;
}