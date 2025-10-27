import { User, UserCredentials } from "@/entities/user";
import { api } from "@/shared/api/baseApi";

interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse {
  user: UserCredentials;
  accessToken: string;
}

export const authApi = {
  async login(credeatials: LoginCredentials): Promise<LoginResponse> {
    const { data } = await api.post<LoginResponse>("/auth/login", credeatials, {
      withCredentials: true,
    });
    console.log(data);
    return data;
  },

  async register(credentials: RegisterCredentials): Promise<void> {
    const { data } = await api.post("/auth/register", credentials, {
      withCredentials: true,
      validateStatus: (status) => status >= 201 && status < 300,
    });
    return data;
  },

  async getCurrentUser(accessToken: string): Promise<User> {
    const { data } = await api.get<User>("/auth/get_user", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      withCredentials: true,
    });
    return data;
  },

  async logout(): Promise<void> {
    const { data } = await api.post(
      "/auth/logout",
      {},
      { withCredentials: true }
    );
    return data;
  },

  async refreshToken(): Promise<{ accessToken: string }> {
    const { data } = await api.post<{ accessToken: string }>(
      "/auth/refresh-token",
      {},
      { withCredentials: true }
    );
    return data;
  },
};
