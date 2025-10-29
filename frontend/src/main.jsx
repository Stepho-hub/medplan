import React from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider, SignIn, SignUp, SignedIn, SignedOut } from '@clerk/clerk-react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthWrapper } from './components/AuthWrapper';
import './index.css';

// Make Clerk optional for local/dev builds. If the VITE_CLERK_PUBLISHABLE_KEY is
// not provided, the app will run in a limited mode without Clerk to allow builds
// and basic UI checks.
const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || null;
if (!clerkKey) {
    // Don't throw — just warn and continue in a degraded mode.
    // This allows frontend builds (vite) and local dev without a Clerk key.
    console.warn('VITE_CLERK_PUBLISHABLE_KEY is not set — Clerk auth disabled for local/dev');
}

function MainContent() {
    return (
        <AuthWrapper>
            <div className="min-h-screen bg-gray-50">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">MedPlan</h1>

                    <SignedOut>
                        <Routes>
                            <Route path="/sign-in/*" element={<SignIn routing="path" path="/sign-in" />} />
                            <Route path="/sign-up/*" element={<SignUp routing="path" path="/sign-up" />} />
                            <Route path="*" element={<SignIn routing="path" path="/sign-in" />} />
                        </Routes>
                    </SignedOut>

                    <SignedIn>
                        <p className="text-gray-600">Healthcare appointments made easy</p>
                        {/* Protected routes will go here */}
                    </SignedIn>
                </div>
            </div>
        </AuthWrapper>
    );
}

function AppRoot() {
    if (clerkKey) {
        return (
            <ClerkProvider publishableKey={clerkKey}>
                <BrowserRouter>
                    <MainContent />
                </BrowserRouter>
            </ClerkProvider>
        );
    }

    // Degraded mode without Clerk
    return (
        <BrowserRouter>
            <MainContent />
        </BrowserRouter>
    );
}

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AppRoot />
    </React.StrictMode>
);