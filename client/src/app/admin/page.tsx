"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  MessageSquare,
  Users,
  ArrowUpRight,
  Plus,
  LoaderCircle,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { getDashboardStats } from "@/services/dashboard.service";
import type { DashboardStats } from "@/services/dashboard.service";
import useAdminAuth from "@/hooks/useAdminAuth";

const initialStats: DashboardStats = {
  totalProperties: 0,
  activeListings: 0,
  totalEnquiries: 0,
  teamMembers: 0,
};

const statCards = [
  {
    key: "totalProperties",
    title: "Total Properties",
    description: "All managed properties",
    icon: Building2,
    href: "/admin/properties",
  },
  {
    key: "activeListings",
    title: "Active Listings",
    description: "Published properties",
    icon: CheckCircle2,
    href: "/admin/properties",
  },
  {
    key: "totalEnquiries",
    title: "Total Enquiries",
    description: "Customer enquiries received",
    icon: MessageSquare,
    href: "/admin/enquiries",
  },
  {
    key: "teamMembers",
    title: "Team Members",
    description: "Staff and agents",
    icon: Users,
    href: "/admin/users",
  },
] as const;

const quickActions = [
  {
    title: "Manage Properties",
    description: "Create, update and manage property listings.",
    href: "/admin/properties",
    icon: Building2,
    adminOnly: false,
  },
  {
    title: "Manage Enquiries",
    description: "Review customer enquiries and assign agents.",
    href: "/admin/enquiries",
    icon: MessageSquare,
    adminOnly: false,
  },
  {
    title: "Manage Team",
    description: "Manage staff members and property agents.",
    href: "/admin/users",
    icon: Users,
    adminOnly: true,
  },
];

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAdminAuth();

  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  const loadDashboardStats = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const dashboardStats = await getDashboardStats();
      setStats(dashboardStats);
    } catch {
      setError("Unable to load dashboard statistics. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading || !user) return;

    let active = true;

    const fetchStats = async () => {
      setLoading(true);
      setError("");

      try {
        const dashboardStats = await getDashboardStats();

        if (active) {
          setStats(dashboardStats);
        }
      } catch {
        if (active) {
          setError("Unable to load dashboard statistics. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchStats();

    return () => {
      active = false;
    };
  }, [authLoading, user]);

  const visibleStatCards = statCards.filter(
    (card) => card.key !== "teamMembers" || isAdmin,
  );

  const visibleQuickActions = quickActions.filter(
    (action) => !action.adminOnly || isAdmin,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Overview
          </p>

          <h2 className="font-serif text-3xl text-[#123C32]">
            Welcome to Gazelle
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your real estate operations from one place.
          </p>
        </div>

        <Link
          href="/admin/properties"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5143] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Manage Properties
        </Link>
      </section>

      {error && (
        <div
          className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          role="alert"
        >
          <div className="flex items-center gap-2 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {error}
          </div>

          <button
            type="button"
            onClick={() => void loadDashboardStats()}
            disabled={loading}
            className="inline-flex items-center gap-2 text-sm font-medium text-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      <section className="mb-10">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#123C32]">
            Business Overview
          </h3>

          <button
            type="button"
            onClick={() => void loadDashboardStats()}
            disabled={loading}
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Refresh
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {visibleStatCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.key}
                href={card.href}
                className="group rounded-xl border border-[#123C32]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-lg bg-[#E7EEE8] p-3">
                    <Icon
                      className="h-5 w-5 text-[#123C32]"
                      aria-hidden="true"
                    />
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 text-gray-300 transition group-hover:text-[#C6A15B]"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-sm text-gray-500">{card.title}</p>

                <div
                  className="my-2 flex min-h-9 items-center"
                  aria-live="polite"
                >
                  {loading ? (
                    <LoaderCircle
                      className="h-6 w-6 animate-spin text-[#C6A15B]"
                      aria-label="Loading statistics"
                    />
                  ) : (
                    <span className="text-3xl font-semibold text-[#123C32]">
                      {stats[card.key].toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-400">{card.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="mb-5 text-lg font-semibold text-[#123C32]">
          Management
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          {visibleQuickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-xl border border-[#123C32]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#E7EEE8]">
                  <Icon className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
                </div>

                <h4 className="mb-2 font-semibold text-[#123C32]">
                  {action.title}
                </h4>

                <p className="mb-4 text-sm leading-6 text-gray-500">
                  {action.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#C6A15B]">
                  Open section
                  <ArrowUpRight
                    className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-[#C6A15B]/30 bg-white p-6">
        <h3 className="mb-2 font-semibold text-[#123C32]">
          Gazelle Global Properties
        </h3>

        <p className="text-sm leading-6 text-gray-500">
          Your Property. Our Commitment. Manage every property, customer enquiry
          and team operation with transparency and professionalism.
        </p>
      </section>
    </div>
  );
}
