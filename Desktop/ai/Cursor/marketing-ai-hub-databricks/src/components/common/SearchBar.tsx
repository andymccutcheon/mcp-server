import { InputHTMLAttributes, KeyboardEvent } from 'react';
import clsx from 'clsx';
import Button from './Button';

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  className?: string;
  onSearchButtonClick?: () => void;
}

export default function SearchBar({ className, onSearchButtonClick, ...props }: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchButtonClick) {
      onSearchButtonClick();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (onSearchButtonClick) {
        onSearchButtonClick();
      }
    }
    
    // Pass the event to any other keyDown handler if provided
    if (props.onKeyDown) {
      props.onKeyDown(e as any);
    }
  };

  // Filter out onKeyDown from props to avoid React warning about overriding it
  const { onKeyDown, ...restProps } = props;

  return (
    <form onSubmit={handleSubmit} className={clsx('relative flex', className)}>
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <svg 
          className="w-4 h-4 text-square-gray" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
          />
        </svg>
      </div>
      <input
        type="search"
        className={clsx(
          'search-input w-full pl-10',
          'focus:ring-2 focus:ring-brand-blue focus:ring-opacity-10'
        )}
        onKeyDown={handleKeyDown}
        {...restProps}
      />
      <Button 
        variant="secondary" 
        type="submit"
        className="ml-2 whitespace-nowrap"
        onClick={onSearchButtonClick}
      >
        Search
      </Button>
    </form>
  );
} 