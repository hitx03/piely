import { render, screen } from '@testing-library/react';
import SiteShell from '@/components/SiteShell';

describe('SiteShell', () => {
  it('renders the hero messaging', () => {
    render(<SiteShell />);
    expect(
      screen.getByText(/founder co-pilot built for resilient product teams/i),
    ).toBeInTheDocument();
  });
});
