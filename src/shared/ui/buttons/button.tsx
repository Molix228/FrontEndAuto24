import { cn } from "@/shared/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
	variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
	size?: 'sm' | 'md' | 'lg'; 
	isLoading?: boolean;
	fullWidth?: boolean;
}

export const Button = ({
	children,
	variant = 'primary',
	size = 'md',
	isLoading = false,
	fullWidth = false,
	disabled,
	className,
	...props
}: ButtonProps) => {
	const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

	const variants = {
		primary: 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105',
		secondary: 'bg-gray-600 text-white hover:bg-gray-700 hover:scale-105',
		outline: 'border border-gray-300 text-gray-700 hover:bg-gray-100 hover:scale-105',
		ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 hover:scale-105',
		danger: 'bg-red-600 text-white hover:bg-red-700 hover:scale-105',
	}

	const sizes = {
		sm: 'h-9 px-3 text-sm',
		md: 'h-10 px-4 text-base',
		lg: 'h-11 px-6 text-lg',
	}

	const widthClass = fullWidth ? 'w-full' : '';

	return (
		<button
			className={cn(
				baseStyles,
				variants[variant],
				sizes[size],
				widthClass,
				className
			)}
			disabled={disabled || isLoading}
			{...props}
		>
			{isLoading ? 'Loading...' : children}
		</button>
	)
}