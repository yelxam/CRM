'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

interface ThemeContextType {
    brandName: string;
    primaryColor: string;
    setBranding: (name: string, color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [brandName, setBrandName] = useState('CRM Kanban');
    const [primaryColor, setPrimaryColor] = useState('#3b82f6'); // Default blue-500

    useEffect(() => {
        // Load from user tenant if available
        if (user && user.tenantId) {
            // In a real app, we would fetch tenant details here if not in user object
            // For now, let's assume we might get it or use defaults till then
            // Or if we updated User type to include tenant branding details
        }
    }, [user]);

    const setBranding = (name: string, color: string) => {
        setBrandName(name);
        setPrimaryColor(color);
        document.documentElement.style.setProperty('--primary', color);
    };

    return (
        <ThemeContext.Provider value={{ brandName, primaryColor, setBranding }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
