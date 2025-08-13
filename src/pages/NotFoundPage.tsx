import React from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

const NotFoundPage: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="max-w-md w-full text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400">404</h1>
                    <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
                        Page Not Found
                    </h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Sorry, we couldn't find the page you're looking for.
                    </p>
                </div>

                <div className="space-y-4">
                    <Link to="/">
                        <Button size="lg" className="w-full">
                            Go Back Home
                        </Button>
                    </Link>
                    <Link to="/tasks">
                        <Button variant="outline" size="lg" className="w-full">
                            View Tasks
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
