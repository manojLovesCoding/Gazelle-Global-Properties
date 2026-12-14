
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  XCircle,
} from "lucide-react";

import { getTeamMembers } from "@/services/user-management.service";

import type {
  TeamMemberFilters,
  TeamMemberListItem,
  TeamMemberRole,
  TeamMemberStatus,
} from "@/types/user-management";

const ITEMS_PER_PAGE = 10;

const ROLE_STYLES: Record<TeamMemberRole, string> = {
  staff: "border-blue-100 bg-blue-50 text-blue-700",
  agent: "border-purple-100 bg-purple-50 text-purple-700",
};

const formatRole = (role: TeamMemberRole): string =>
  role.charAt(0).toUpperCase() + role.slice(1);

const formatDate = (date?: string | null): string => {
  if (!date) return "Never";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

export default function AdminUsersPage() {
  const [members, setMembers] = useState<TeamMemberListItem[]>([]);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: ITEMS_PER_PAGE,
    totalUsers: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Filter input values.
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<TeamMemberRole | "">("");
  const [status, setStatus] = useState<TeamMemberStatus | "">("");

  // Filters currently applied to the API request.
  const [appliedFilters, setAppliedFilters] = useState<TeamMemberFilters>({
    page: 1,
    limit: ITEMS_PER_PAGE,
  });

  // One fetch implementation handles initial load, filtering,
  // pagination, refresh, and retry.
  useEffect(() => {
    let active = true;

    const fetchTeamMembers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getTeamMembers(appliedFilters);

        if (!active) return;

        setMembers(response.data.users);
        setPagination(response.data.pagination);
      } catch {
        if (active) {
          setError("Unable to load team members. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchTeamMembers();

    return () => {
      active = false;
    };
  }, [appliedFilters, reloadKey]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setAppliedFilters({
      search: search.trim() || undefined,
      role: role || undefined,
      status: status || undefined,
      page: 1,
      limit: ITEMS_PER_PAGE,
    });
  };

  const handleReset = () => {
    setSearch("");
    setRole("");
    setStatus("");

    setAppliedFilters({
      page: 1,
      limit: ITEMS_PER_PAGE,
    });
  };

  const handleRefresh = () => {
    setReloadKey((previous) => previous + 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (
      nextPage < 1 ||
      nextPage > pagination.totalPages ||
      loading
    ) {
      return;
    }

    setAppliedFilters((current) => ({
      ...current,
      page: nextPage,
    }));
  };

  const hasActiveFilters = Boolean(
    appliedFilters.search ||
      appliedFilters.role ||
      appliedFilters.status,
  );

  // These summary counts describe the currently loaded page.
  const activeMembers = members.filter((member) => member.isActive).length;
  const inactiveMembers = members.filter((member) => !member.isActive).length;
  const staffMembers = members.filter((member) => member.role === "staff").length;
  const agentMembers = members.filter((member) => member.role === "agent").length;

  const focusClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
              Administration
            </p>

            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#123C32]">
              Team Members
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your staff and agents, account details and access status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[#123C32]/15 bg-white px-4 py-3 text-sm font-medium text-[#123C32] transition hover:bg-[#E7EEE8] disabled:cursor-not-allowed disabled:opacity-50 ${focusClass}`}
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <Link
              href="/admin/users/new"
              className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194D40] ${focusClass}`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Team Member
            </Link>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-[#E7EEE8] p-3">
                <Users className="h-5 w-5 text-[#123C32]" aria-hidden="true" />
              </div>

              <span className="text-xs text-gray-400">All results</span>
            </div>

            <p className="mt-4 text-2xl font-semibold text-[#123C32]">
              {pagination.totalUsers}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Total team members
            </p>
          </div>

          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-green-50 p-3">
                <CheckCircle2 className="h-5 w-5 text-green-700" aria-hidden="true" />
              </div>

              <span className="text-xs text-gray-400">Current page</span>
            </div>

            <p className="mt-4 text-2xl font-semibold text-[#123C32]">
              {activeMembers}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Active members
            </p>
          </div>

          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-blue-50 p-3">
                <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
              </div>

              <span className="text-xs text-gray-400">Current page</span>
            </div>

            <p className="mt-4 text-2xl font-semibold text-[#123C32]">
              {staffMembers}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Staff members
            </p>
          </div>

          <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-purple-50 p-3">
                <UserRound className="h-5 w-5 text-purple-700" aria-hidden="true" />
              </div>

              <span className="text-xs text-gray-400">Current page</span>
            </div>

            <p className="mt-4 text-2xl font-semibold text-[#123C32]">
              {agentMembers}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Agent members
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-xl border border-[#123C32]/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />

            <h2 className="font-semibold text-[#123C32]">
              Search and Filters
            </h2>
          </div>

          <form
            onSubmit={handleSearch}
            className="grid gap-4 lg:grid-cols-[minmax(220px,1fr)_180px_180px_auto_auto]"
          >
            <div className="relative">
              <label htmlFor="team-search" className="sr-only">
                Search by name or email
              </label>

              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              />

              <input
                id="team-search"
                name="search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or email"
                className={`w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 ${focusClass}`}
              />
            </div>

            <div>
              <label htmlFor="team-role" className="sr-only">
                Filter by role
              </label>

              <select
                id="team-role"
                name="role"
                value={role}
                onChange={(event) =>
                  setRole(event.target.value as TeamMemberRole | "")
                }
                className={`w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 ${focusClass}`}
              >
                <option value="">All Roles</option>
                <option value="staff">Staff</option>
                <option value="agent">Agent</option>
              </select>
            </div>

            <div>
              <label htmlFor="team-status" className="sr-only">
                Filter by account status
              </label>

              <select
                id="team-status"
                name="status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as TeamMemberStatus | "")
                }
                className={`w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10 ${focusClass}`}
              >
                <option value="">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194D40] disabled:cursor-not-allowed disabled:opacity-50 ${focusClass}`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Apply Filters
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className={`rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 ${focusClass}`}
            >
              Reset
            </button>
          </form>

          {hasActiveFilters && (
            <p className="mt-3 text-xs text-[#C6A15B]" role="status">
              Filters applied
            </p>
          )}
        </div>

        {/* Team members table */}
        <div className="overflow-hidden rounded-xl border border-[#123C32]/10 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center md:px-6">
            <div>
              <h2 className="font-semibold text-[#123C32]">
                All Team Members
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {pagination.totalUsers} team members found
              </p>
            </div>

            <span className="text-xs text-gray-400">
              Showing {members.length} of {pagination.totalUsers}
            </span>
          </div>

          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="m-5 flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
              />

              <div className="flex-1">
                <p className="text-sm font-medium text-red-700">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={handleRefresh}
                  className={`mt-2 text-xs font-semibold text-red-700 underline ${focusClass}`}
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div
              className="flex min-h-72 items-center justify-center"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-3 text-[#123C32]">
                <LoaderCircle
                  aria-hidden="true"
                  className="h-6 w-6 animate-spin"
                />

                <span className="text-sm">
                  Loading team members...
                </span>
              </div>
            </div>
          ) : !error && members.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 rounded-full bg-[#E7EEE8] p-4">
                <Users className="h-8 w-8 text-[#123C32]" aria-hidden="true" />
              </div>

              <h3 className="font-semibold text-[#123C32]">
                No team members found
              </h3>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                No team members match your current search or filters.
                Try changing your filters or create a new team member.
              </p>

              {!hasActiveFilters && (
                <Link
                  href="/admin/users/new"
                  className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123C32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194D40] ${focusClass}`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Team Member
                </Link>
              )}
            </div>
          ) : !error ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] border-collapse text-left">
                  <caption className="sr-only">
                    Team members, their roles, contact details, account status,
                    login dates, and management links.
                  </caption>

                  <thead className="bg-[#F7F5EF]">
                    <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th scope="col" className="px-5 py-4 md:px-6">
                        Team Member
                      </th>
                      <th scope="col" className="px-5 py-4">Role</th>
                      <th scope="col" className="px-5 py-4">Phone</th>
                      <th scope="col" className="px-5 py-4">Status</th>
                      <th scope="col" className="px-5 py-4">Last Login</th>
                      <th scope="col" className="px-5 py-4">Joined</th>
                      <th scope="col" className="px-5 py-4 text-right">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {members.map((member) => (
                      <tr
                        key={member._id}
                        className="transition hover:bg-[#F7F5EF]/70"
                      >
                        <td className="px-5 py-4 md:px-6">
                          <div className="flex items-center gap-3">
                            <div
                              aria-hidden="true"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E7EEE8] text-sm font-semibold text-[#123C32]"
                            >
                              {member.name.trim().charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#252B27]">
                                {member.name}
                              </p>

                              <p className="mt-1 truncate text-xs text-gray-500">
                                {member.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${ROLE_STYLES[member.role]}`}
                          >
                            {formatRole(member.role)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-sm text-gray-600">
                            {member.phone || "—"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {member.isActive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                              <CheckCircle2
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                              <XCircle
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                              Inactive
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap text-xs text-gray-500">
                            {formatDate(member.lastLoginAt)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span className="whitespace-nowrap text-xs text-gray-500">
                            {formatDate(member.createdAt)}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/users/${member._id}`}
                            aria-label={`Manage ${member.name}`}
                            className={`inline-flex items-center gap-2 rounded-lg border border-[#123C32]/15 px-3 py-2 text-xs font-medium text-[#123C32] transition hover:bg-[#E7EEE8] ${focusClass}`}
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            Manage
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center md:px-6">
                <p className="text-xs text-gray-500" aria-live="polite">
                  Page {pagination.currentPage} of{" "}
                  {pagination.totalPages || 1}
                  {" · "}
                  {pagination.totalUsers} total team members
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handlePageChange(pagination.currentPage - 1)
                    }
                    disabled={!pagination.hasPreviousPage || loading}
                    className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${focusClass}`}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handlePageChange(pagination.currentPage + 1)
                    }
                    disabled={!pagination.hasNextPage || loading}
                    className={`inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 ${focusClass}`}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* Inactive members note */}
        {!loading && !error && inactiveMembers > 0 && (
          <p className="text-xs text-gray-400">
            {inactiveMembers} inactive member
            {inactiveMembers === 1 ? "" : "s"} on this page.
          </p>
        )}
      </div>
    </div>
  );
}
