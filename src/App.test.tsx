import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RouterProvider } from '@tanstack/react-router';
import { createAppRouter } from './App';

describe('HomePage', () => {
  it('renders the 7x7 grid with Conte unemployed and Allegri back at Milan', async () => {
    render(<RouterProvider router={createAppRouter()} />);

    expect(await screen.findByRole('link', { name: /la giostra/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /manager club matrix/i })).toBeInTheDocument();
    expect(screen.getAllByText('Antonio Conte').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Unemployed').length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Massimiliano Allegri previously managed Milan/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Massimiliano Allegri is rumored at Napoli/i)).toBeDisabled();
    expect(screen.getByLabelText(/Gennaro Gattuso is rumored at Lazio/i)).toBeDisabled();
  });

  it('uses the latest stint when a manager has multiple tenures at one club', async () => {
    render(<RouterProvider router={createAppRouter()} />);

    const allegriMilan = await screen.findByLabelText(/Massimiliano Allegri previously managed Milan/i);
    fireEvent.click(allegriMilan);

    expect(await screen.findByRole('dialog', { name: /stint detail/i })).toHaveTextContent(/Jul 2025 - May 2026/i);
  });
});
