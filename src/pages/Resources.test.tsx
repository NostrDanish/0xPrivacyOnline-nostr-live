import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Resources from './Resources';

vi.mock('@unhead/react', () => ({
  useSeoMeta: vi.fn(),
}));

vi.mock('@/components/layout/SiteLayout', () => ({
  SiteLayout: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('Resources directory', () => {
  it('renders the directory and all providers by default', () => {
    render(<Resources />);
    expect(screen.getByRole('heading', { name: /tools for the independent stack/i })).toBeInTheDocument();
    expect(screen.getByText(/Showing 17 of 17 services/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'RackNerd' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hot Wallet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nym VPN' })).toBeInTheDocument();
  });

  it('filters providers by search term and can clear the search', () => {
    render(<Resources />);
    const search = screen.getByRole('searchbox', { name: /find a service/i });
    fireEvent.change(search, { target: { value: 'router' } });
    expect(screen.getByRole('heading', { name: 'Atmo Router' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'RackNerd' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /clear search/i }));
    expect(screen.getByRole('heading', { name: 'RackNerd' })).toBeInTheDocument();
  });

  it('filters by category and reports an empty result state', () => {
    render(<Resources />);
    fireEvent.click(screen.getByRole('button', { name: 'AI & models' }));
    expect(screen.getByRole('heading', { name: 'Atmo Router' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'RackNerd' })).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox', { name: /find a service/i }), {
      target: { value: 'no-such-provider' },
    });
    expect(screen.getByRole('heading', { name: 'No services found' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show all services' })).toBeInTheDocument();
  });

  it('shows the full referral disclosure on request', () => {
    render(<Resources />);
    fireEvent.click(screen.getByRole('button', { name: 'Read full disclosure' }));
    expect(screen.getByText(/project owner may receive a referral benefit/i)).toBeInTheDocument();
  });

  it('provides separate referral and direct URLs with safe link attributes', () => {
    render(<Resources />);
    const card = screen.getByRole('article', { name: /racknerd/i });
    const referralLink = within(card).getByRole('link', { name: /visit racknerd/i });
    const directLink = within(card).getByRole('link', { name: /visit directly/i });
    expect(referralLink).toHaveAttribute('href', 'https://my.racknerd.com/aff.php?aff=21380');
    expect(referralLink).toHaveAttribute('rel', 'sponsored noopener noreferrer');
    expect(directLink).toHaveAttribute('href', 'https://racknerd.com/');
    expect(directLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
