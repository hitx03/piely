import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders with placeholder', () => {
    render(<SearchBar placeholder="Search..." />);
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
  });

  it('has proper accessibility label', () => {
    render(<SearchBar />);
    expect(screen.getByLabelText('Search')).toBeInTheDocument();
  });

  it('calls onSearch when input value changes', async () => {
    const handleSearch = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={handleSearch} />);
    
    const input = screen.getByLabelText('Search');
    await user.type(input, 'test query');
    
    expect(handleSearch).toHaveBeenCalledWith('test query');
  });

  it('calls onChange prop when provided', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onChange={handleChange} />);
    
    const input = screen.getByLabelText('Search');
    await user.type(input, 'a');
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('disables input when disabled prop is true', () => {
    render(<SearchBar disabled />);
    const input = screen.getByLabelText('Search');
    expect(input).toBeDisabled();
  });

  it('accepts custom className', () => {
    const { container } = render(<SearchBar className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('forwards ref correctly', () => {
    const ref = jest.fn();
    render(<SearchBar ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });

  it('renders search icon', () => {
    const { container } = render(<SearchBar />);
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('supports default value', () => {
    render(<SearchBar defaultValue="initial search" />);
    const input = screen.getByLabelText('Search') as HTMLInputElement;
    expect(input.value).toBe('initial search');
  });

  it('has proper input type', () => {
    render(<SearchBar />);
    const input = screen.getByLabelText('Search');
    expect(input).toHaveAttribute('type', 'search');
  });

  it('focuses on click', async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    const input = screen.getByLabelText('Search');
    
    await user.click(input);
    expect(input).toHaveFocus();
  });
});
