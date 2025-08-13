import { configureStore } from '@reduxjs/toolkit';
import authSlice, { loginSuccess, logout } from '@/features/auth/authSlice';
import { AuthState } from '@/types';

// Mock store for testing
const createMockStore = (initialState?: Partial<AuthState>) => {
    return configureStore({
        reducer: {
            auth: authSlice,
        },
        preloadedState: {
            auth: {
                user: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
                error: null,
                ...initialState,
            },
        },
    });
};

describe('Auth Slice', () => {
    it('should handle initial state', () => {
        const store = createMockStore();
        const state = store.getState();

        expect(state.auth.isAuthenticated).toBe(false);
        expect(state.auth.user).toBeNull();
        expect(state.auth.token).toBeNull();
        expect(state.auth.isLoading).toBe(false);
        expect(state.auth.error).toBeNull();
    });

    it('should handle login success', () => {
        const store = createMockStore();
        const mockUser = {
            id: '1',
            email: 'test@example.com',
            name: 'Test User',
            role: 'user' as const,
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
        };
        const mockToken = 'test-token';

        store.dispatch(loginSuccess({ user: mockUser, token: mockToken }));
        const state = store.getState();

        expect(state.auth.isAuthenticated).toBe(true);
        expect(state.auth.user).toEqual(mockUser);
        expect(state.auth.token).toBe(mockToken);
        expect(state.auth.isLoading).toBe(false);
        expect(state.auth.error).toBeNull();
    });

    it('should handle logout', () => {
        const store = createMockStore({
            isAuthenticated: true,
            user: {
                id: '1',
                email: 'test@example.com',
                name: 'Test User',
                role: 'user',
                createdAt: '2024-01-01',
                updatedAt: '2024-01-01',
            },
            token: 'test-token',
        });

        store.dispatch(logout());
        const state = store.getState();

        expect(state.auth.isAuthenticated).toBe(false);
        expect(state.auth.user).toBeNull();
        expect(state.auth.token).toBeNull();
        expect(state.auth.isLoading).toBe(false);
        expect(state.auth.error).toBeNull();
    });
});
