import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon';
  children: ReactNode;
  className?: string;
}

export default function Button({ 
  variant = 'primary', 
  children, 
  className, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'transition-all duration-200 ease-in-out',
        {
          'btn-primary': variant === 'primary',
          'btn-secondary': variant === 'secondary',
          'bg-none border-none cursor-pointer p-sm rounded-sm hover:bg-square-gray-lighter': variant === 'icon',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
} 