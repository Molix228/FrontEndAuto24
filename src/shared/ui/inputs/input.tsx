import { cn } from "@/shared/lib/utils";
import { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	disabled?: boolean;
	autoComplete?: AutoFill | undefined;
	error?: string;
	helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
	(
		{
			label,
			disabled = false,
			autoComplete,
			error,
			helperText,
			className,
			...props
		}, ref
	) => {
	return (
		<div className='w-full'>
			{label && (
				<label className="mb-2 block text-sm font-medium text-gray-700">
					{label}
				</label>
			)}

			<input
				ref={ref}
				disabled={disabled}
				autoComplete={autoComplete}
				className={cn(
					'flex h-10 w-full text-blue-500 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm transition-colors',
					'placeholder:text-gray-400',
					'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0',
					'disabled:cursor-not-allowed disabled:opacity-50',
					error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
					className
				)}
				{...props}
			/>

			{error && (
				<p className="mt-1 text-sm text-red-600">{error}</p>
			)}

			{helperText && !error && (
				<p className="mt-1 text-sm text-gray-500">{helperText}</p>
			)}
		</div>
	)
});

Input.displayName = 'Input';