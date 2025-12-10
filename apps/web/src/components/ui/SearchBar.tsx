import React from 'react';

export interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ onSearch, className = '', ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onSearch) {
        onSearch(e.target.value);
      }
      if (props.onChange) {
        props.onChange(e);
      }
    };

    return (
      <div className={`relative ${className}`}>
        <input
          ref={ref}
          type="search"
          className="w-full h-search-bar px-4 bg-bg-primary border border-border rounded-lg font-primary text-body text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-action-secondary focus:border-transparent transition-all duration-fast ease-out disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Search"
          {...props}
          onChange={handleChange}
        />
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 w-icon-md h-icon-md text-text-secondary pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    );
  }
);

SearchBar.displayName = 'SearchBar';
