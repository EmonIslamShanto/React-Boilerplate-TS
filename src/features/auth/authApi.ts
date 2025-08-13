import { api } from '@/services/api';
import { User, ApiResponse } from '@/types';

interface LoginRequest {
    email: string;
    password: string;
}

interface LoginResponse {
    user: User;
    token: string;
}

interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}

export const authApi = api.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<ApiResponse<LoginResponse>, LoginRequest>({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                data: credentials,
            }),
            invalidatesTags: ['User'],
        }),
        register: builder.mutation<ApiResponse<LoginResponse>, RegisterRequest>({
            query: (userData) => ({
                url: '/auth/register',
                method: 'POST',
                data: userData,
            }),
            invalidatesTags: ['User'],
        }),
        logout: builder.mutation<ApiResponse<null>, void>({
            query: () => ({
                url: '/auth/logout',
                method: 'POST',
            }),
            invalidatesTags: ['User'],
        }),
        getCurrentUser: builder.query<ApiResponse<User>, void>({
            query: () => ({
                url: '/auth/me',
                method: 'GET',
            }),
            providesTags: ['User'],
        }),
        refreshToken: builder.mutation<ApiResponse<{ token: string }>, void>({
            query: () => ({
                url: '/auth/refresh',
                method: 'POST',
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useLogoutMutation,
    useGetCurrentUserQuery,
    useRefreshTokenMutation,
} = authApi;
