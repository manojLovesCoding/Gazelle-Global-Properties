"use client";

import { useCallback, useEffect, useState } from "react";

import {
  clearAuthSession,
  getAuthToken,
  getCurrentUser,
  logoutUser,
  restoreAuthSession,
} from "@/services/auth.service";

import type { AuthUser } from "@/types/auth";

interface UseAdminAuthReturn {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
  error: string;
  logout: () => Promise<void>;
}

export default function useAdminAuth(): UseAdminAuthReturn {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const verifyAdminSession = async () => {
      try {
        restoreAuthSession();

        if (!getAuthToken()) {
          return;
        }

        const currentUser = await getCurrentUser();

        if (!isActive) {
          return;
        }

        if (currentUser.role !== "admin") {
          clearAuthSession();
          setError("You do not have permission to access the admin dashboard.");
          return;
        }

        setUser(currentUser);
      } catch {
        clearAuthSession();

        if (isActive) {
          setUser(null);
          setError("Your session has expired. Please log in again.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void verifyAdminSession();

    return () => {
      isActive = false;
    };
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  }, []);

  return {
    user,
    loading,
    isAdmin: user?.role === "admin",
    error,
    logout,
  };
}
