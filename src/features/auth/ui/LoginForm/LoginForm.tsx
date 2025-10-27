'use client'

import { useSearchParams } from "next/navigation"
import { useAuth } from "../../model/useAuth"
import { FormEvent, useEffect, useState } from "react"
import { Input } from "@/shared/ui/inputs/input"
import { Button } from "@/shared/ui/buttons/button"
import { LoginFormData } from "@/shared/types/FormData"

export const LoginForm = () => {
	const { login, isLoading, error } = useAuth()
	const searchParams = useSearchParams()
	const [formData, setFormData] = useState<LoginFormData>({
		username: "",
		password: ""
	})
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [showRegisteredMessage, setShowRegisteredMessage] = useState(false)

	useEffect(() => {
		if (searchParams?.get('registered') === 'true') {
			// schedule state update asynchronously to avoid synchronous setState in effect
			const showTimer = setTimeout(() => {
				setShowRegisteredMessage(true)
			}, 0)

			const hideTimer = setTimeout(() => {
				setShowRegisteredMessage(false)
			}, 5000)

			return () => {
				clearTimeout(showTimer)
				clearTimeout(hideTimer)
			}
		}
	}, [searchParams])

	const validateForm = () => {
		const newErrors: Record<string, string> = {}

		if (!formData.username) {
			newErrors.username = 'Username is required'
		}

		if (!formData.password) {
			newErrors.password = 'Password is required'
		} else if (formData.password.length < 8) {
			newErrors.password = 'Password must be at least 8 characters'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleChange = (field: keyof LoginFormData, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }))
		setErrors((prev) => ({ ...prev, [field]: '' }))
	}

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()

		if (!validateForm()) return

		await login(formData.username, formData.password)
	}

	return (
		<form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
			<h2 className="text-3xl font-bold text-center text-blue-500">
				Log-in to your account
			</h2>

			{showRegisteredMessage && (
				<div className="rounded-lg bg-green-200 p-4 text-sm text-green-800">
					🎉 Registration successful! Please log in. 🎉
				</div>
			)}

			{error && (
				<div className="rounded-lg bg-red-200 p-4 text-sm text-red-700">
					{error}
				</div>
			)}

			<Input
				label="Username"
				value={formData.username}
				onChange={(e) => handleChange('username', e.target.value)}
				error={errors.username}
				disabled={isLoading}
				placeholder="Enter your username"
				autoComplete="username"
			/>

			<Input
				label="Password"
				type="password"
				value={formData.password}
				onChange={(e) => handleChange('password', e.target.value)}
				error={errors.password}
				disabled={isLoading}
				placeholder="*********"
				autoComplete="current-password"
			/>

			<Button 
				type="submit" 
				variant={!formData.username || !formData.password ? 'secondary': 'primary'}
				size="lg"
				fullWidth
				isLoading={isLoading}
				disabled={!formData.username || !formData.password || isLoading}
			>
				Enter
			</Button>

			<div className="text-center text-sm text-gray-600">
        Do not have an account?{' '}
        <a 
          href="/register" 
          className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          Create account 
        </a>
      </div>
		</form>
	)
}