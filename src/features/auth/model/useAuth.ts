"use client";

import { useUserStore } from "@/entities/user";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { authApi } from "../api/authApi";

export const useAuth = () => {
  const router = useRouter();
  const { setUser, clearUser } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (username: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const { user: userCredentials, accessToken } = await authApi.login({
        username,
        password,
      });

      // MARK: Save accessToken to localStorage
      localStorage.setItem("accessToken", accessToken);

      // MARK: Fetch full user data(safeUser)
      const fullUser = await authApi.getCurrentUser(accessToken);

      // MARK: Save user to store
      setUser(fullUser);

      router.push("/");

      return { success: true, userCredentials };
    } catch (err: any) {
      const message = err.response?.data?.message || "Login Error";
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    username: string,
    email: string,
    password: string
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      await authApi.register({ username, email, password });

      router.push("/login?registered=true");

      return { success: true };
    } catch (err: any) {
      const message = err.response?.data?.message || "Registration Error";
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error("Logout Error:", err);
    } finally {
      localStorage.removeItem("accessToken");
      clearUser();
      router.push("/login");
    }
  };

  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        const { accessToken } = await authApi.refreshToken();
        localStorage.setItem("accessToken", accessToken);
      }

      const user = await authApi.getCurrentUser(token || "");
      setUser(user);

      return true;
    } catch (err) {
      localStorage.removeItem("accessToken");
      clearUser();
      return false;
    }
  }, [setUser, clearUser]);

  return {
    login,
    register,
    logout,
    checkAuth,
    isLoading,
    error,
  };
};
