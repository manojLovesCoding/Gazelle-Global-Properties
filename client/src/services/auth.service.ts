
import api from "@/lib/axios";

import type {
  AuthMeResponse,
  AuthUser,
  LoginCredentials,
  LoginResponse,
} from "@/types/auth";

const TOKEN_KEY = "gazelle_admin_token";

// Store JWT for the current browser session.
const saveToken = (token: string): void => {
  sessionStorage.setItem(TOKEN_KEY, token);

  api.defaults.headers.common.Authorization = `Bearer ${token}`;
};

// Retrieve the current session token.
export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  return sessionStorage.getItem(TOKEN_KEY);
};

// Restore the Authorization header after a page reload.
export const restoreAuthSession = (): string | null => {
  const token = getAuthToken();

  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }

  return token;
};

// Remove the local authentication session.
export const clearAuthSession = (): void => {
  sessionStorage.removeItem(TOKEN_KEY);

  delete api.defaults.headers.common.Authorization;
};

// Authenticate user.
export const loginUser = async (
  credentials: LoginCredentials,
): Promise<AuthUser> => {
  const response = await api.post<LoginResponse>(
    "/auth/login",
    credentials,
  );

  const { token, user } = response.data.data;

  saveToken(token);

  return user;
};

// Retrieve authenticated user profile.
export const getCurrentUser = async (): Promise<AuthUser> => {
  const token = getAuthToken();

  if (!token) {
    throw new Error("Authentication token not found.");
  }

  const response = await api.get<AuthMeResponse>(
    "/auth/me",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.data.user;
};

// Logout user.
export const logoutUser = async (): Promise<void> => {
  try {
    await api.post("/auth/logout");
  } finally {
    clearAuthSession();
  }
};
