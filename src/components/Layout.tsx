import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAppSelector } from '@/hooks/redux';
import Navbar from './Navbar';

const Layout: React.FC = () => {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main className="py-6">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
