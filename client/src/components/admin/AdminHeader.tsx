
"use client";

import Link from "next/link";
import {
  Menu,
  ChevronRight,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import type { AuthUser } from "@/types/auth";

interface AdminHeaderProps {
  title: string;
  onMenuClick: () => void;
  user: AuthUser;
  onLogout: () => void;
}

const roleLabels: Record<AuthUser["role"], string> = {
  admin: "Administrator",
  staff: "Staff Member",
  agent: "Property Agent",
};

export default function AdminHeader({
  title,
  onMenuClick,
  user,
  onLogout,
}: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between border-b border-[#123C32]/10 bg-white/95 px-5 py-3 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-[#123C32] transition hover:bg-[#E7EEE8] lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div>
          <div className="mb-1 hidden items-center gap-2 text-xs text-gray-400 sm:flex">
            <Link
              href="/admin"
              className="transition hover:text-[#123C32]"
            >
              Dashboard
            </Link>

            <ChevronRight className="h-3 w-3" />

            <span className="font-medium text-[#C6A15B]">
              {title}
            </span>
          </div>

          <h1 className="text-lg font-semibold text-[#123C32] md:text-xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full bg-[#E7EEE8] px-3 py-2 sm:flex">
          <ShieldCheck className="h-4 w-4 text-[#123C32]" />

          <span className="text-xs font-medium text-[#123C32]">
            {roleLabels[user.role]}
          </span>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-[#123C32]">
            {user.name}
          </p>

          <p className="text-xs text-gray-500">
            {user.email}
          </p>
        </div>

        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123C32] text-sm font-semibold text-[#C6A15B]"
          title={user.name}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Sign out"
          title="Sign out"
          className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
