
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import { isAxiosError } from "axios";

import {
  clearAuthSession,
  getAuthToken,
  getCurrentUser,
  loginUser,
  restoreAuthSession,
} from "@/services/auth.service";

import type { AuthUser } from "@/types/auth";

const roleLabels = {
  admin: "Administrator",
  staff: "Staff Member",
  agent: "Property Agent",
} as const;

const getDashboardRoute = (role: AuthUser["role"]): string => {
  switch (role) {
    case "admin":
      return "/admin";
    case "staff":
      return "/staff";
    case "agent":
      return "/agent";
    default:
      return "/login";
  }
};

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const checkExistingSession = async () => {
      try {
        restoreAuthSession();

        if (!getAuthToken()) {
          return;
        }

        const user = await getCurrentUser();

        if (!isActive) {
          return;
        }

        if (!user.isActive) {
          clearAuthSession();
          setError(
            "Your account is inactive. Please contact the administrator.",
          );
          return;
        }

        if (["admin", "staff", "agent"].includes(user.role)) {
          router.replace(getDashboardRoute(user.role));
          return;
        }

        clearAuthSession();
      } catch {
        clearAuthSession();
      } finally {
        if (isActive) {
          setCheckingSession(false);
        }
      }
    };

    void checkExistingSession();

    return () => {
      isActive = false;
    };
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const user = await loginUser({
        email: email.trim(),
        password,
      });

      if (!["admin", "staff", "agent"].includes(user.role)) {
        clearAuthSession();
        setError(
          "Access denied. You are not authorized to access this portal.",
        );
        return;
      }

      if (!user.isActive) {
        clearAuthSession();
        setError(
          "Your account is inactive. Please contact the administrator.",
        );
        return;
      }

      router.replace(getDashboardRoute(user.role));
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message
        : undefined;

      setError(
        typeof message === "string"
          ? message
          : "Unable to sign in. Please check your credentials and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">Checking your session...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF] px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123C32] text-[#C6A15B]"
          >
            <Building2 className="h-8 w-8" />
          </Link>

          <h1 className="mt-5 text-2xl font-semibold tracking-wide text-[#123C32]">
            GAZELLE
          </h1>

          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gray-500">
            Global Properties
          </p>

          <p className="mt-5 text-sm text-gray-600">
            Team Portal
          </p>
        </div>

        <div className="rounded-2xl border border-[#123C32]/10 bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-semibold text-[#123C32]">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Sign in to access your Gazelle workspace.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#252B27]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  maxLength={254}
                  autoComplete="username"
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#252B27]"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 py-3 pl-12 pr-12 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#123C32]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <LoaderCircle className="h-5 w-5 animate-spin" />}
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-7 border-t border-gray-100 pt-5">
            <p className="text-center text-xs leading-5 text-gray-500">
              Secure access for authorized Gazelle team members.
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {Object.values(roleLabels).map((role) => (
                <span
                  key={role}
                  className="rounded-full bg-[#E7EEE8] px-3 py-1 text-[11px] font-medium text-[#123C32]"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-gray-500">
          Your Property. Our Commitment.
        </p>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-[#123C32] transition hover:text-[#C6A15B]"
          >
            Back to Website
          </Link>
        </div>
      </div>
    </main>
  );
}
