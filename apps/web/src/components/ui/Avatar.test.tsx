import { render, screen, waitFor } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders with image source', () => {
    render(<Avatar src="https://example.com/avatar.jpg" alt="User Avatar" />);
    const img = screen.getByAltText('User Avatar');
    expect(img).toBeInTheDocument();
    expect(img.tagName).toBe('IMG');
  });

  it('renders fallback text when no image source', () => {
    render(<Avatar alt="John Doe" fallback="JD" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders first letter of alt as fallback when no fallback prop', () => {
    render(<Avatar alt="John Doe" />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('applies small size classes', () => {
    const { container } = render(<Avatar size="sm" alt="Small" />);
    const avatar = container.firstChild;
    expect(avatar).toHaveClass('w-8');
    expect(avatar).toHaveClass('h-8');
  });

  it('applies medium size classes by default', () => {
    const { container } = render(<Avatar alt="Medium" />);
    const avatar = container.firstChild;
    expect(avatar).toHaveClass('w-10');
    expect(avatar).toHaveClass('h-10');
  });

  it('applies large size classes', () => {
    const { container } = render(<Avatar size="lg" alt="Large" />);
    const avatar = container.firstChild;
    expect(avatar).toHaveClass('w-12');
    expect(avatar).toHaveClass('h-12');
  });

  it('accepts custom className', () => {
    const { container } = render(<Avatar alt="Custom" className="custom-class" />);
    const avatar = container.firstChild;
    expect(avatar).toHaveClass('custom-class');
  });

  it('has proper accessibility role', () => {
    const { container } = render(<Avatar alt="Accessible Avatar" />);
    const avatar = container.querySelector('[role="img"]');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute('aria-label', 'Accessible Avatar');
  });

  it('handles image load error by showing fallback', async () => {
    render(<Avatar src="invalid-url.jpg" alt="Test User" fallback="TU" />);
    const img = screen.getByAltText('Test User') as HTMLImageElement;
    
    if (img && img.tagName === 'IMG') {
      img.dispatchEvent(new Event('error'));
    }
    
    await waitFor(() => {
      expect(screen.getByText('TU')).toBeInTheDocument();
    });
  });

  it('has rounded-full styling', () => {
    const { container } = render(<Avatar alt="Round" />);
    const avatar = container.firstChild;
    expect(avatar).toHaveClass('rounded-full');
  });
});
