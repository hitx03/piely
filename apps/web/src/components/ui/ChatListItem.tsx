import React from 'react';

export interface ChatListItemProps {
  title: string;
  preview?: string;
  timestamp?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export const ChatListItem: React.FC<ChatListItemProps> = ({
  title,
  preview,
  timestamp,
  selected = false,
  onClick,
  className = '',
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={`min-h-[60px] p-chat-list-padding rounded-md bg-bg-primary cursor-pointer transition-all duration-fast ease-out hover:bg-bg-hover focus:outline-none focus:ring-2 focus:ring-action-secondary focus:ring-offset-2 ${
        selected ? 'bg-bg-hover ring-2 ring-action-secondary' : ''
      } ${className}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      aria-selected={selected}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h3 className="font-primary text-body font-bold text-text-primary truncate flex-1">
            {title}
          </h3>
          {timestamp && (
            <span className="text-timestamp text-text-secondary ml-2 flex-shrink-0">
              {timestamp}
            </span>
          )}
        </div>
        {preview && (
          <p className="text-caption text-text-secondary truncate">
            {preview}
          </p>
        )}
      </div>
    </div>
  );
};
