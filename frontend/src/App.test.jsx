import React from 'react';
import { render, screen } from '@testing-library/react';
import MainContent from './main.jsx'; // If AppRoot is the main export, use AppRoot

test('renders MedPlan header', () => {
    render(<MainContent />);
    const header = screen.getByText(/MedPlan/i);
    expect(header).toBeInTheDocument();
});
