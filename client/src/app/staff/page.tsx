
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  MessageSquare,
  ArrowUpRight,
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
    description: "Managed property listings",
    icon: Building2,
    href: "/staff/properties",
  },
  {
    key: "activeListings",
    title: "Active Listings",
    description: "Published properties",
    icon: CheckCircle2,
    href: "/staff/properties",
  },
  {
    key: "totalEnquiries",
    title: "Total Enquiries",
    description: "Customer enquiries received",
    icon: MessageSquare,
    href: "/staff/enquiries",
  },
] as const;

const quickActions = [
  {
    title: "Manage Properties",
    description:
      "View, create and update property listings.",
    href: "/staff/properties",
    icon: Building2,
  },
  {
    title: "Manage Enquiries",
    description:
      "Review customer enquiries and follow up with prospective clients.",
    href: "/staff/enquiries",
    icon: MessageSquare,
  },
];

export default function StaffDashboardPage() {
  const { user, loading: authLoading } = useAdminAuth();

  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboardStats = useCallback(async () => {
    if (!user || user.role !== "staff") {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const dashboardStats = await getDashboardStats(false);

      setStats(dashboardStats);
    } catch {
      setError(
        "Unable to load dashboard statistics. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading || !user || user.role !== "staff") {
      return;
    }

    let active = true;

    const fetchStats = async () => {
      try {
        setLoading(true);

        const dashboardStats = await getDashboardStats(false);

        if (active) {
          setStats(dashboardStats);
          setError("");
        }
      } catch {
        if (active) {
          setError(
            "Unable to load dashboard statistics. Please try again.",
          );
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

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Staff Workspace
          </p>

          <h2 className="font-serif text-3xl text-[#123C32]">
            Welcome{user?.name ? `, ${user.name}` : " to Gazelle"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage property listings and customer enquiries.
          </p>
        </div>

        <Link
          href="/staff/properties"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5143]"
        >
          <Building2 className="h-4 w-4" />
          View Properties
        </Link>
      </section>

      {error && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            {error}
          </div>

          <button
            type="button"
            onClick={() => void loadDashboardStats()}
            disabled={loading}
            className="inline-flex items-center gap-2 text-sm font-medium text-red-700 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      )}

      <section className="mb-10">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#123C32]">
            Workspace Overview
          </h3>

          <button
            type="button"
            onClick={() => void loadDashboardStats()}
            disabled={loading}
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123C32] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.key}
                href={card.href}
                className="group rounded-xl border border-[#123C32]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-lg bg-[#E7EEE8] p-3">
                    <Icon className="h-5 w-5 text-[#123C32]" />
                  </div>

                  <ArrowUpRight className="h-4 w-4 text-gray-300 transition group-hover:text-[#C6A15B]" />
                </div>

                <p className="text-sm text-gray-500">
                  {card.title}
                </p>

                <div className="my-2 flex min-h-9 items-center">
                  {loading ? (
                    <LoaderCircle className="h-6 w-6 animate-spin text-[#C6A15B]" />
                  ) : (
                    <span className="text-3xl font-semibold text-[#123C32]">
                      {stats[card.key].toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-400">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="mb-5 text-lg font-semibold text-[#123C32]">
          Operations
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-xl border border-[#123C32]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#E7EEE8]">
                  <Icon className="h-5 w-5 text-[#123C32]" />
                </div>

                <h4 className="mb-2 font-semibold text-[#123C32]">
                  {action.title}
                </h4>

                <p className="mb-4 text-sm leading-6 text-gray-500">
                  {action.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#C6A15B]">
                  Open section
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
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
          Your Property. Our Commitment. Deliver transparent and
          professional service through effective property management
          and customer enquiry handling.
        </p>
      </section>
    </div>
  );
}
