
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  LoaderCircle,
  Save,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

import { createTeamMember } from "@/services/user-management.service";

import type {
  CreateTeamMemberInput,
  TeamMemberRole,
} from "@/types/user-management";

export default function CreateTeamMemberPage() {
  const router = useRouter();
  const submittingRef = useRef(false);

  const [formData, setFormData] = useState<CreateTeamMemberInput>({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "staff",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    field: keyof CreateTeamMemberInput,
    value: string,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone?.trim() || "";
    const password = formData.password;

    if (name.length < 2 || name.length > 100) {
      setError("Name must contain between 2 and 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 12 || password.length > 128) {
      setError("Password must contain between 12 and 128 characters.");
      return;
    }

    if (phone.length > 20) {
      setError("Phone number cannot exceed 20 characters.");
      return;
    }

    const payload: CreateTeamMemberInput = {
      name,
      email,
      password,
      role: formData.role,
      ...(phone ? { phone } : {}),
    };

    submittingRef.current = true;
    setSubmitting(true);
    setError("");

    try {
      await createTeamMember(payload);

      toast.success("Team member created successfully.");
      router.push("/admin/users");
    } catch (err: unknown) {
      let message = "Unable to create team member. Please try again.";

      if (axios.isAxiosError(err)) {
        message =
          err.response?.data?.message ||
          (err.response?.status === 409
            ? "An account with this email address already exists."
            : message);
      }

      setError(message);
      toast.error(message);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DEDCD3] bg-white px-4 py-3 text-sm text-[#252B27] outline-none transition placeholder:text-[#A4A39B] focus:border-[#123C32] focus:ring-2 focus:ring-[#123C32]/10";

  const linkClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

  const buttonClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-10">
      <div className="mb-8">
        <Link
          href="/admin/users"
          className={`inline-flex items-center gap-2 text-sm font-medium text-[#64736B] transition hover:text-[#123C32] ${linkClass}`}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Team Members
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7EEE8] text-[#123C32]">
            <UserPlus size={23} aria-hidden="true" />
          </div>

          <div>
            <h1 className="font-serif text-2xl font-semibold text-[#123C32] sm:text-3xl">
              Create Team Member
            </h1>
            <p className="mt-1 text-sm text-[#788078]">
              Add a new Staff or Agent account to your team.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="overflow-hidden rounded-2xl border border-[#E7E4DA] bg-white shadow-sm">
          <div className="border-b border-[#EEECE5] px-6 py-5 sm:px-8">
            <h2 className="text-base font-semibold text-[#252B27]">
              Account Information
            </h2>
            <p className="mt-1 text-sm text-[#858A82]">
              Enter the details required to create the account.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 px-6 py-7 sm:grid-cols-2 sm:px-8">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-[#343B35]"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="Enter full name"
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
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="name@example.com"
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
                maxLength={20}
                autoComplete="tel"
                placeholder="Enter phone number"
                value={formData.phone || ""}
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
                Team Role <span className="text-red-500">*</span>
              </label>
              <select
                id="role"
                name="role"
                required
                value={formData.role}
                onChange={(event) =>
                  handleChange(
                    "role",
                    event.target.value as TeamMemberRole,
                  )
                }
                className={inputClass}
              >
                <option value="staff">Staff</option>
                <option value="agent">Agent</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-[#343B35]"
              >
                Initial Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                aria-describedby="password-hint"
                placeholder="Enter a secure password"
                value={formData.password}
                onChange={(event) =>
                  handleChange("password", event.target.value)
                }
                className={inputClass}
              />
              <p
                id="password-hint"
                className="mt-2 text-xs text-[#858A82]"
              >
                Password must contain between 12 and 128 characters.
              </p>
            </div>
          </div>

          <div className="border-t border-[#EEECE5] bg-[#FAF9F5] px-6 py-5 sm:px-8">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#A1844E]"
              />
              <p className="text-xs leading-5 text-[#737970]">
                The new account will be created as active. Only Staff and
                Agent accounts can be created through this form.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div
            id="form-error"
            role="alert"
            aria-live="assertive"
            className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/admin/users"
            className={`inline-flex items-center justify-center rounded-xl border border-[#DCD9CF] px-6 py-3 text-sm font-medium text-[#555E56] transition hover:bg-[#F5F4EF] ${linkClass}`}
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1A5143] disabled:cursor-not-allowed disabled:opacity-60 ${buttonClass}`}
          >
            {submitting ? (
              <>
                <LoaderCircle
                  size={17}
                  aria-hidden="true"
                  className="animate-spin"
                />
                Creating Account...
              </>
            ) : (
              <>
                <Save size={17} aria-hidden="true" />
                Create Team Member
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
