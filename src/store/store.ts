import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/services/api';
import authSlice from '@/features/auth/authSlice';
import tasksSlice from '@/features/tasks/tasksSlice';
import themeSlice from '@/features/theme/themeSlice';

export const store = configureStore({
    reducer: {
        // RTK Query API slice
        [api.reducerPath]: api.reducer,

        // Feature slices
        auth: authSlice,
        tasks: tasksSlice,
        theme: themeSlice,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    // Ignore RTK Query actions
                    'api/executeQuery/pending',
                    'api/executeQuery/fulfilled',
                    'api/executeQuery/rejected',
                    'api/executeMutation/pending',
                    'api/executeMutation/fulfilled',
                    'api/executeMutation/rejected',
                ],
            },
        }).concat(api.middleware),
    devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
