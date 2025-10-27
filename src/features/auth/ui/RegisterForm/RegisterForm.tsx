'use client'

import { FormEvent, useState } from "react"
import { useAuth } from "../../model/useAuth"
import { Input } from "@/shared/ui/inputs/input"
import { Button } from "@/shared/ui/buttons/button"
import { RegFormData } from "@/shared/types/FormData"


export const RegisterForm = () => {
	const { register, isLoading, error } = useAuth()

	const [formData, setFormData] = useState<RegFormData>({
		username: "",
		email: "",
		password: ""
	})

	const [errors, setErrors] = useState<Record<string, string>>({})

	const validateForm = () => {
		const newErrors: Record<string, string> = {}

		if (!formData.username) {
			newErrors.username = "Username is required"
		} else if (formData.username.length < 3) {
			newErrors.username = "Username must be at least 3 characters"
		}

		if (!formData.email) {
			newErrors.email = "Email is required"
			// !/\S+@\S+\.\S+/.test(
		} else if (formData.email.length < 5) {
			newErrors.email = "Email is invalid"
		}

		if (!formData.password) {
			newErrors.password = "Password is required"
		} else if (formData.password.length < 8) {
			newErrors.password = "Password must be at least 8 characters"
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}
	
	const handleChange = (field: keyof RegFormData, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }))
		setErrors((prev) => ({ ...prev, [field]: '' }))
	}

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()

		if (!validateForm()) return

		await register(
			formData.username,
			formData.email,
			formData.password
		)
	}
	

	return (
		<form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
			<h2 className="text-3xl font-bold text-center text-blue-500">Create account</h2>

			{error && 
				<div className="text-red-700 rounded-lg bg-red-200 p-4 text-sm">
					{error}
				</div>
			}

			<Input 
				label="Username"
				type="text"
				value={formData.username}
				onChange={(e) => handleChange('username', e.target.value)}
				error={errors.username}
				placeholder="Enter your username"
				disabled={isLoading}
				autoComplete="username"
			/>

			<Input
				label="Email"
				type="email"
				value={formData.email}
				onChange={(e) => handleChange('email', e.target.value)}
				error={errors.email}
				placeholder="example123@mail.com"
				disabled={isLoading}
				autoComplete="email"
			/>

			<Input
				label="Password"
				type="password"
				value={formData.password}
				onChange={(e) => handleChange('password', e.target.value)}
				error={errors.password}
				placeholder="********"
				disabled={isLoading}
				autoComplete="new-password"
			/>

			<Button 
				type="submit" 
				variant={!formData.email || !formData.username || !formData.password ? 'secondary': 'primary'}
				size="lg"
				fullWidth
				isLoading={isLoading}
				disabled={!formData.email || !formData.username || !formData.password || isLoading}
			>
				Register
			</Button>

			<div className="text-center text-sm text-gray-600">
				Do you have an account? 
				<a href="/login" className="font-medium text-blue-600 hover:text-blue-700 hover:underline">
					Login
				</a>
			</div>
		</form>
	)
}