import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon';
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className = '', children, disabled, ...props }, ref) => {
    const baseClasses = 'font-primary transition-all duration-fast ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
      primary: 'bg-action-primary text-white rounded-lg px-5 py-2.5 hover:opacity-90 active:scale-95 focus:ring-action-primary',
      secondary: 'bg-transparent border border-border-secondary rounded-sm px-4 py-2 hover:bg-bg-hover active:scale-95 focus:ring-gray-medium',
      icon: 'w-icon-button h-icon-button rounded-full flex items-center justify-center hover:bg-bg-hover active:scale-95 focus:ring-gray-medium',
    };

    const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled}
        aria-disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
