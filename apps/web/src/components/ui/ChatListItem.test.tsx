import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChatListItem } from './ChatListItem';

describe('ChatListItem', () => {
  it('renders title correctly', () => {
    render(<ChatListItem title="My Chat" />);
    expect(screen.getByText('My Chat')).toBeInTheDocument();
  });

  it('renders preview text when provided', () => {
    render(<ChatListItem title="Chat" preview="Preview text" />);
    expect(screen.getByText('Preview text')).toBeInTheDocument();
  });

  it('renders timestamp when provided', () => {
    render(<ChatListItem title="Chat" timestamp="2m ago" />);
    expect(screen.getByText('2m ago')).toBeInTheDocument();
  });

  it('does not render preview when not provided', () => {
    const { container } = render(<ChatListItem title="Chat" />);
    expect(container.querySelector('.text-caption')).not.toBeInTheDocument();
  });

  it('applies selected styles when selected', () => {
    render(<ChatListItem title="Selected" selected />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-bg-hover');
    expect(button).toHaveAttribute('aria-selected', 'true');
  });

  it('does not apply selected styles when not selected', () => {
    render(<ChatListItem title="Not Selected" />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-selected', 'false');
  });

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(<ChatListItem title="Click me" onClick={handleClick} />);
    
    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick on Enter key press', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(<ChatListItem title="Keyboard" onClick={handleClick} />);
    
    const button = screen.getByRole('button');
    button.focus();
    await user.keyboard('{Enter}');
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('calls onClick on Space key press', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(<ChatListItem title="Keyboard" onClick={handleClick} />);
    
    const button = screen.getByRole('button');
    button.focus();
    await user.keyboard(' ');
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has proper role and tabIndex', () => {
    render(<ChatListItem title="Accessible" />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('tabIndex', '0');
  });

  it('accepts custom className', () => {
    render(<ChatListItem title="Custom" className="custom-class" />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('truncates long title text', () => {
    render(<ChatListItem title="Very long title text" />);
    const title = screen.getByText('Very long title text');
    expect(title).toHaveClass('truncate');
  });

  it('truncates long preview text', () => {
    render(<ChatListItem title="Chat" preview="Very long preview text" />);
    const preview = screen.getByText('Very long preview text');
    expect(preview).toHaveClass('truncate');
  });

  it('can be focused via keyboard navigation', () => {
    render(<ChatListItem title="Focus me" />);
    const button = screen.getByRole('button');
    button.focus();
    expect(button).toHaveFocus();
  });
});
