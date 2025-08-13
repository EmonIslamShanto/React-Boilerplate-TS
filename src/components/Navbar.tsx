import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { logout } from '@/features/auth/authSlice';
import { toggleTheme } from '@/features/theme/themeSlice';
import Button from './ui/Button';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    const { mode } = useAppSelector((state) => state.theme);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const handleThemeToggle = () => {
        dispatch(toggleTheme());
    };

    return (
        <nav className="bg-white dark:bg-gray-800 shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link
                            to="/"
                            className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
                        >
                            React Boilerplate TS
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/tasks"
                                    className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                                >
                                    Tasks
                                </Link>
                                <span className="text-gray-700 dark:text-gray-300">
                                    Welcome, {user?.name}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleThemeToggle}
                                    className="p-2"
                                >
                                    {mode === 'dark' ? '☀️' : '🌙'}
                                </Button>
                                <Button variant="outline" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleThemeToggle}
                                    className="p-2"
                                >
                                    {mode === 'dark' ? '☀️' : '🌙'}
                                </Button>
                                <Link to="/login">
                                    <Button size="sm">Login</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
