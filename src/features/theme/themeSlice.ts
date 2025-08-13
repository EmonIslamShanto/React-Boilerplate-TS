import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ThemeMode } from '@/types';

interface ThemeState {
    mode: ThemeMode;
    systemTheme: 'light' | 'dark';
}

const getSystemTheme = (): 'light' | 'dark' => {
    if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
};

const getStoredTheme = (): ThemeMode => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('theme') as ThemeMode;
        return stored || 'system';
    }
    return 'system';
};

const initialState: ThemeState = {
    mode: getStoredTheme(),
    systemTheme: getSystemTheme(),
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
            if (typeof window !== 'undefined') {
                localStorage.setItem('theme', action.payload);
            }
        },
        setSystemTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
            state.systemTheme = action.payload;
        },
        toggleTheme: (state) => {
            const newMode = state.mode === 'light' ? 'dark' : 'light';
            state.mode = newMode;
            if (typeof window !== 'undefined') {
                localStorage.setItem('theme', newMode);
            }
        },
    },
});

export const { setTheme, setSystemTheme, toggleTheme } = themeSlice.actions;

export default themeSlice.reducer;
