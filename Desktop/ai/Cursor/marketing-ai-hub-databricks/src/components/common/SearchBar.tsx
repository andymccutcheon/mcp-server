import { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  className?: string;
}

export default function SearchBar({ className, ...props }: SearchBarProps) {
  return (
    <div className={clsx('relative', className)}>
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
        {...props}
      />
    </div>
  );
} 