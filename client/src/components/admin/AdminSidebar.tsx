
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Users,
  Settings,
  Globe,
  ChevronRight,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { UserRole } from "@/types/auth";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
}

interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  roles: UserRole[];
}

const navigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    roles: ["admin", "staff", "agent"],
  },
  {
    title: "Properties",
    href: "/admin/properties",
    icon: Building2,
    roles: ["admin", "staff", "agent"],
  },
  {
    title: "Enquiries",
    href: "/admin/enquiries",
    icon: MessageSquare,
    roles: ["admin", "staff", "agent"],
  },
  {
    title: "Team Members",
    href: "/admin/users",
    icon: Users,
    roles: ["admin"],
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    roles: ["admin"],
  },
];

export default function AdminSidebar({
  isOpen,
  onClose,
  role,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const visibleNavigationItems = navigationItems.filter((item) =>
    item.roles.includes(role),
  );

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#123C32]/10 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#123C32]/10 px-6">
          <Link
            href="/admin"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#123C32] text-sm font-bold text-[#C6A15B]">
              G
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide text-[#123C32]">
                GAZELLE
              </p>

              <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500">
                Global Properties
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-1">
            {visibleNavigationItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#123C32] text-white"
                      : "text-gray-600 hover:bg-[#E7EEE8] hover:text-[#123C32]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    {item.title}
                  </span>

                  {isActive && (
                    <ChevronRight className="h-4 w-4 text-[#C6A15B]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#123C32]/10 p-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-[#E7EEE8] hover:text-[#123C32]"
          >
            <Globe className="h-5 w-5" />
            <span>Visit Public Website</span>
          </Link>

          <div className="mt-4 rounded-xl bg-[#F7F5EF] p-4">
            <p className="text-xs font-semibold text-[#123C32]">
              Gazelle Global Properties
            </p>

            <p className="mt-1 text-[11px] text-gray-500">
              Your Property. Our Commitment.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
