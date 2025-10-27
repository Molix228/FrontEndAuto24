import { Button } from "@/shared/ui/buttons/button"
import Link from "next/link"

export const HomePage = () => {
	return (
		<div className="min-h-screen bg-linear-to-br from-blue-100 to-indigo-300">
			<header className="border-b bg-white-80 backdrop-blur-sm">
				<div className="container mx-auto flex items-center justify-between px-4 py-4">
					<div className="text-2xl font-bold text-blue-600">
						Auto24
					</div>
					<div className="flex gap-3">
						<Link href={'/register'}>
							<Button size="lg" variant="primary">Register</Button>
						</Link>
						<Link href={'/login'}>
							<Button size="md" variant="secondary">Login</Button>
						</Link>
					</div>
				</div>
			</header>

			<main className="container mx-auto px-4 py-20">
				<div className="mx-auto max-w-4xl text-center">
					<h1 className="mb-6 text-5xl font-bold text-gray-900">
						Welcome to Auto24
					</h1>
					<p className="mb-8 text-xl text-gray-600 animate-pulse">
						Your Ultimate Car Marketplace!
					</p>
					<div className="flex justify-center gap-4">
						<Link href={'/register'}>
							<Button size="lg" className="bg-blue-500 animate-pulse" variant="primary">Start Now</Button>
						</Link>
						<Link href={'/login'}>
							<Button size="md" variant="outline">More...</Button>
						</Link>
					</div>
				</div>
			</main>
		</div>
	)
}