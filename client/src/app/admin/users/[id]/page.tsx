
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  LoaderCircle,
  Mail,
  Phone,
  RefreshCw,
  Save,
  ShieldCheck,
  UserRound,
  UserRoundCheck,
  UserRoundX,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

import {
  getTeamMemberById,
  updateTeamMember,
  updateTeamMemberStatus,
} from "@/services/user-management.service";

import type {
  TeamMember,
  UpdateTeamMemberInput,
} from "@/types/user-management";

export default function TeamMemberDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const memberId = params.id;

  const [member, setMember] = useState<TeamMember | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [error, setError] = useState("");
  const [statusError, setStatusError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const savingRef = useRef(false);
  const statusUpdatingRef = useRef(false);

  useEffect(() => {
    let active = true;

    const fetchMember = async () => {
      try {
        const response = await getTeamMemberById(memberId);

        if (!active) return;

        const user = response.data.user;

        setMember(user);
        setFormData({
          name: user.name,
          email: user.email,
          phone: user.phone || "",
        });
        setError("");
        setStatusError("");
      } catch (err: unknown) {
        if (!active) return;

        const message = axios.isAxiosError(err)
          ? err.response?.data?.message ||
            "Unable to load team member details."
          : "Unable to load team member details.";

        setError(message);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchMember();

    return () => {
      active = false;
    };
  }, [memberId, reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setReloadKey((previous) => previous + 1);
  };

  const handleChange = (
    field: keyof typeof formData,
    value: string,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const handleSave = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!member || savingRef.current) return;

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();

    if (name.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (name.length > 100) {
      setError("Name cannot exceed 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (phone.length > 20) {
      setError("Phone number cannot exceed 20 characters.");
      return;
    }

    const payload: UpdateTeamMemberInput = {
      name,
      email,
      phone: phone || null,
    };

    savingRef.current = true;

    try {
      setSaving(true);
      setError("");

      const response = await updateTeamMember(member.id, payload);
      const updatedUser = response.data.user;

      setMember((previous) =>
        previous ? { ...previous, ...updatedUser } : updatedUser,
      );

      setFormData({
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone || "",
      });

      toast.success("Team member details updated successfully.");
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message ||
          "Unable to update team member details."
        : "Unable to update team member details.";

      setError(message);
      toast.error(message);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const handleStatusChange = async () => {
    if (!member || statusUpdatingRef.current) return;

    const action = member.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this ${member.role} account?`,
    );

    if (!confirmed) return;

    statusUpdatingRef.current = true;

    try {
      setStatusUpdating(true);
      setStatusError("");

      const response = await updateTeamMemberStatus(member.id, {
        isActive: !member.isActive,
      });

      setMember((previous) =>
        previous
          ? { ...previous, ...response.data.user }
          : previous,
      );

      toast.success(
        `Team member account ${action}d successfully.`,
      );
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message ||
          "Unable to update account status."
        : "Unable to update account status.";

      setStatusError(message);
      toast.error(message);
    } finally {
      statusUpdatingRef.current = false;
      setStatusUpdating(false);
    }
  };

  const formatDate = (value?: string | null) => {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Not available";
    }

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DEDCD3] bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-[#A4A39B] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

  const focusClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

  if (loading) {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle
            className="h-6 w-6 animate-spin"
            aria-hidden="true"
          />
          <span className="text-sm">
            Loading team member details...
          </span>
        </div>
      </div>
    );
  }

  if (error && !member) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
          <AlertCircle
            className="mx-auto h-10 w-10 text-red-500"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-lg font-semibold text-[#252B27]">
            Unable to load team member
          </h2>

          <p
            className="mt-2 text-sm text-[#737970]"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/admin/users")}
              className={`rounded-xl border border-[#DEDCD3] px-5 py-3 text-sm font-medium text-[#555E56] ${focusClass}`}
            >
              Back to Team Members
            </button>

            <button
              type="button"
              onClick={handleRetry}
              className={`inline-flex items-center gap-2 rounded-xl bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1A5143] ${focusClass}`}
            >
              <RefreshCw size={16} aria-hidden="true" />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!member) return null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
      <Link
        href="/admin/users"
        className={`inline-flex items-center gap-2 text-sm font-medium text-[#64736B] transition hover:text-[#123C32] ${focusClass}`}
      >
        <ArrowLeft size={17} aria-hidden="true" />
        Back to Team Members
      </Link>

      <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7EEE8] text-[#123C32]">
            <UserRound size={27} aria-hidden="true" />
          </div>

          <div>
            <h1 className="font-serif text-2xl font-semibold text-[#123C32] sm:text-3xl">
              Team Member Details
            </h1>

            <p className="mt-1 text-sm text-[#788078]">
              View and manage this team member account.
            </p>
          </div>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
            member.isActive
              ? "bg-[#E7EEE8] text-[#246044]"
              : "bg-[#FCE9E7] text-[#A33D35]"
          }`}
          aria-label={
            member.isActive ? "Active account" : "Inactive account"
          }
        >
          <span
            className={`h-2 w-2 rounded-full ${
              member.isActive ? "bg-[#39845B]" : "bg-[#C65B50]"
            }`}
            aria-hidden="true"
          />
          {member.isActive ? "Active Account" : "Inactive Account"}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <form onSubmit={handleSave}>
            <div className="overflow-hidden rounded-2xl border border-[#E7E4DA] bg-white shadow-sm">
              <div className="border-b border-[#EEECE5] px-6 py-5 sm:px-8">
                <h2 className="text-base font-semibold text-[#252B27]">
                  Personal Information
                </h2>

                <p className="mt-1 text-sm text-[#858A82]">
                  Update the team member&apos;s contact information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 px-6 py-7 sm:grid-cols-2 sm:px-8">
                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-[#343B35]"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formData.name}
                    onChange={(event) =>
                      handleChange("name", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-[#343B35]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-[#343B35]"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    value={formData.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="text-sm font-medium text-[#343B35]"
                  >
                    Team Role
                  </label>

                  <input
                    id="role"
                    type="text"
                    readOnly
                    value={member.role === "staff" ? "Staff" : "Agent"}
                    className={`${inputClass} cursor-not-allowed bg-[#F7F5EF]`}
                  />

                  <p className="mt-2 text-xs text-[#858A82]">
                    Role cannot be changed from this page.
                  </p>
                </div>
              </div>

              {error && (
                <div
                  className="mx-6 mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-8"
                  role="alert"
                  aria-live="assertive"
                >
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <p>{error}</p>
                </div>
              )}

              <div className="flex justify-end border-t border-[#EEECE5] bg-[#FAF9F5] px-6 py-5 sm:px-8">
                <button
                  type="submit"
                  disabled={saving}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1A5143] disabled:cursor-not-allowed disabled:opacity-60 ${focusClass}`}
                >
                  {saving ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <Save size={17} aria-hidden="true" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          <div className="rounded-2xl border border-[#E7E4DA] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-base font-semibold text-[#252B27]">
              Account Information
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <CalendarDays
                  className="mt-1 text-[#A1844E]"
                  size={19}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-[#858A82]">
                    Account Created
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#343B35]">
                    {formatDate(member.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-1 text-[#A1844E]"
                  size={19}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-[#858A82]">
                    Last Login
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#343B35]">
                    {formatDate(member.lastLoginAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-1 text-[#A1844E]"
                  size={19}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-[#858A82]">Email</p>
                  <p className="mt-1 break-all text-sm font-medium text-[#343B35]">
                    {member.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-1 text-[#A1844E]"
                  size={19}
                  aria-hidden="true"
                />

                <div>
                  <p className="text-xs text-[#858A82]">Phone</p>
                  <p className="mt-1 text-sm font-medium text-[#343B35]">
                    {member.phone || "Not provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E7E4DA] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck
                size={21}
                className="text-[#A1844E]"
                aria-hidden="true"
              />

              <h2 className="text-base font-semibold text-[#252B27]">
                Account Status
              </h2>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#737970]">
              {member.isActive
                ? "This account is active and can access the platform according to its assigned role."
                : "This account is inactive and cannot access protected platform features."}
            </p>

            {statusError && (
              <div
                className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                role="alert"
                aria-live="assertive"
              >
                {statusError}
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleStatusChange()}
              disabled={statusUpdating}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${focusClass} ${
                member.isActive
                  ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                  : "bg-[#123C32] text-white hover:bg-[#1A5143]"
              }`}
            >
              {statusUpdating ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : member.isActive ? (
                <UserRoundX size={17} aria-hidden="true" />
              ) : (
                <UserRoundCheck size={17} aria-hidden="true" />
              )}

              {statusUpdating
                ? "Updating..."
                : member.isActive
                  ? "Deactivate Account"
                  : "Activate Account"}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E7E4DA] bg-[#F7F5EF] p-6">
            <div className="flex items-center gap-3 text-[#123C32]">
              <CheckCircle2 size={20} aria-hidden="true" />

              <h2 className="text-sm font-semibold">
                Access Information
              </h2>
            </div>

            <p className="mt-3 text-xs leading-6 text-[#737970]">
              Account permissions are determined by the assigned role.
              Staff and Agent accounts have different access levels.
              Only an Administrator can manage team member accounts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
