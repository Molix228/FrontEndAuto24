'use client'

import { useAuth } from "@/features/auth/model/useAuth";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface AuthProviderProps {
	children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
	const { checkAuth } = useAuth();
	const [isChecking, setIsChecking] = useState(true);
	const pathname = usePathname();

	const publicRoutes = ['/home', '/login', '/register']

	const isPublicRoute = publicRoutes.some(route => {
		if (route === '/') return pathname === '/';
		return pathname?.startsWith(route)
	});

	useEffect(() => {
		const initAuth = async () => {
			if (isPublicRoute) {
				setIsChecking(false)
				return
			}

			await checkAuth()
			setIsChecking(false)
		}

		initAuth()
	}, [pathname, isPublicRoute, checkAuth])

	if (isChecking && !isPublicRoute) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gray-50">
				<div className="text-center">
					<div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"/>
					<p className="text-sm text-gray-600">Loading...</p>
				</div>
			</div>
		)
	}

	return <>{ children }</>
}