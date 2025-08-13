import React from 'react';
import { cn } from '@/utils/helpers';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, ...props }, ref) => {
        return (
            <div className="space-y-2">
                {label && (
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={cn(
                        'flex h-10 w-full rounded-md border px-3 py-2 text-sm',
                        'border-gray-300 bg-white text-gray-900',
                        'placeholder:text-gray-500',
                        'focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        'dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100',
                        'dark:placeholder:text-gray-400 dark:focus:border-primary-400',
                        error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                )}
                {helperText && !error && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
