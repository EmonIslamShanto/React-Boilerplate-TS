import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from '@/components/ui/Button';

describe('Button Component', () => {
    it('renders button with text', () => {
        render(<Button>Click me</Button>);
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });

    it('handles click events', () => {
        const handleClick = jest.fn();
        render(<Button onClick={handleClick}>Click me</Button>);

        fireEvent.click(screen.getByText('Click me'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('shows loading state', () => {
        render(
            <Button isLoading>Loading button</Button>
        );

        expect(screen.getByText('Loading button')).toBeInTheDocument();
        // Check for spinner (svg element)
        expect(document.querySelector('svg')).toBeInTheDocument();
    });

    it('is disabled when loading', () => {
        render(
            <Button isLoading>Loading button</Button>
        );

        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
    });

    it('applies correct variant classes', () => {
        render(<Button variant="primary">Primary button</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('bg-primary-600');
    });

    it('applies correct size classes', () => {
        render(<Button size="lg">Large button</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('px-6', 'py-3');
    });
});
