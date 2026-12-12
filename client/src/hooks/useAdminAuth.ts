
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
  isStaff: boolean;
  isAgent: boolean;
  isAuthorized: boolean;
  error: string;
  logout: () => Promise<void>;
}

export default function useAdminAuth(): UseAdminAuthReturn {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const verifyDashboardSession = async () => {
      try {
        restoreAuthSession();

        if (!getAuthToken()) {
          return;
        }

        const currentUser = await getCurrentUser();

        if (!isActive) {
          return;
        }

        if (!currentUser.isActive) {
          clearAuthSession();
          setError("Your account is inactive. Please contact the administrator.");
          return;
        }

        if (!["admin", "staff", "agent"].includes(currentUser.role)) {
          clearAuthSession();
          setError("You are not authorized to access this dashboard.");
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

    void verifyDashboardSession();

    return () => {
      isActive = false;
    };
  }, []);

  const logout = useCallback(async () => {
  try {
    await logoutUser();
  } finally {
    clearAuthSession();
    setUser(null);
  }
}, []);

  const isAdmin = user?.role === "admin";
  const isStaff = user?.role === "staff";
  const isAgent = user?.role === "agent";

  return {
    user,
    loading,
    isAdmin,
    isStaff,
    isAgent,
    isAuthorized: isAdmin || isStaff || isAgent,
    error,
    logout,
  };
}
