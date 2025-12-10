import React from 'react';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  fallback,
  className = '',
}) => {
  const [imageError, setImageError] = React.useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const classes = `${sizeClasses[size]} rounded-full flex items-center justify-center bg-peach text-text-primary font-primary font-bold overflow-hidden ${className}`;

  const showFallback = !src || imageError;

  return (
    <div className={classes} role="img" aria-label={alt}>
      {showFallback ? (
        <span>{fallback || alt.charAt(0).toUpperCase()}</span>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
};
