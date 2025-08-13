import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppSelector } from '@/hooks/redux';
import { cn } from '@/utils/helpers';
import ErrorBoundary from '@/components/ErrorBoundary';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import TasksPage from '@/pages/TasksPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ProtectedRoute from '@/components/ProtectedRoute';

const App: React.FC = () => {
    const theme = useAppSelector((state) => state.theme.mode);
    const systemTheme = useAppSelector((state) => state.theme.systemTheme);

    // Determine the effective theme
    const effectiveTheme = theme === 'system' ? systemTheme : theme;

    React.useEffect(() => {
        // Apply theme class to html element
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(effectiveTheme);
    }, [effectiveTheme]);

    return (
        <div className={cn('min-h-screen bg-white dark:bg-gray-900 transition-colors')}>
            <ErrorBoundary>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/" element={<Layout />}>
                        <Route index element={<HomePage />} />
                        <Route
                            path="/tasks"
                            element={
                                <ProtectedRoute>
                                    <TasksPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </ErrorBoundary>
        </div>
    );
};

export default App;
