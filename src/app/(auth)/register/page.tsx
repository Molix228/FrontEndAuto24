import { RegisterPage } from "@/pages/register";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: 'Register - Auto24',
	description: "Create new account"
}

export function Page() {
	return <RegisterPage />
}