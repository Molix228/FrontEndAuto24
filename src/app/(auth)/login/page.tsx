import { LoginPage } from "@/pages/login";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Login - Auto24",
	description: 'Enter to your account',
}

export function Page() {
	return <LoginPage />
}