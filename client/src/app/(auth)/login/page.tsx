"use client";

import { useState, type FormEvent } from "react";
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

import { clearAuthSession, loginUser } from "@/services/auth.service";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const user = await loginUser({
        email: email.trim(),
        password,
      });

      if (user.role !== "admin") {
        clearAuthSession();
        setError(
          "Access denied. This login portal is restricted to administrators.",
        );
        return;
      }

      router.replace("/admin");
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

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF] px-5 py-12">
      <div className="w-full max-w-md">
        {/* Brand */}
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

          <p className="mt-5 text-sm text-gray-600">Administrator Portal</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-[#123C32]/10 bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-semibold text-[#123C32]">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Sign in to access your administration workspace.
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
            {/* Email */}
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

            {/* Password */}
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C32] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B5143] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <LoaderCircle className="h-5 w-5 animate-spin" />}

              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-5 text-gray-500">
            Restricted access. Only authorized administrators can access this
            portal.
          </p>
        </div>

        {/* Footer */}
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
