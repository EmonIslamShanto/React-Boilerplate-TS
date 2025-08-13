// Global type definitions

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role: 'admin' | 'user';
    createdAt: string;
    updatedAt: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface ApiError {
    message: string;
    statusCode: number;
    errors?: Record<string, string[]>;
}

export interface ApiResponse<T = any> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T = any> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
    userId: string;
}

export interface CreateTaskDto {
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {
    completed?: boolean;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppConfig {
    apiBaseUrl: string;
    apiTimeout: number;
    featureFlags: {
        darkMode: boolean;
        notifications: boolean;
    };
    app: {
        title: string;
        version: string;
    };
}
