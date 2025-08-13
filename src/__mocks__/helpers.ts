import { AppConfig } from '@/types';

// Mock configuration for tests
export const getConfig = (): AppConfig => ({
    apiBaseUrl: 'https://jsonplaceholder.typicode.com',
    apiTimeout: 10000,
    featureFlags: {
        darkMode: false,
        notifications: true,
    },
    app: {
        title: 'React Boilerplate TS',
        version: '1.0.0',
    },
});

// Class names utility (similar to clsx)
export const cn = (...classes: (string | undefined | null | false)[]): string => {
    return classes.filter(Boolean).join(' ');
};

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;

    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

// Throttle utility
export const throttle = <T extends (...args: any[]) => any>(
    func: T,
    limit: number
): ((...args: Parameters<T>) => void) => {
    let inThrottle: boolean;

    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

// Mock storage utilities for tests
export const storage = {
    get: <T>(key: string, defaultValue?: T): T | null => {
        return defaultValue || null;
    },
    set: (key: string, value: any): void => {
        // Mock implementation
    },
    remove: (key: string): void => {
        // Mock implementation
    },
    clear: (): void => {
        // Mock implementation
    },
};

// Format bytes to human readable format
export const formatBytes = (bytes: number, decimals: number = 2): string => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Generate random ID
export const generateId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};

// Capitalize first letter
export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Truncate text
export const truncate = (text: string, length: number): string => {
    if (text.length <= length) return text;
    return text.substr(0, length).trim() + '...';
};

// Validate email
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
    return true; // Mock successful copy
};

// Sleep utility for async operations
export const sleep = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};
