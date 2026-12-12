
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import StaffSidebar from "@/components/staff/StaffSidebar";
import StaffHeader from "@/components/staff/StaffHeader";

import useAdminAuth from "@/hooks/useAdminAuth";

import type { ReactNode } from "react";

interface StaffLayoutProps {
  children: ReactNode;
}

const getPageTitle = (pathname: string): string => {
  const routes: Record<string, string> = {
    "/staff": "Dashboard",
    "/staff/properties": "Properties",
    "/staff/enquiries": "Enquiries",
  };

  if (routes[pathname]) {
    return routes[pathname];
  }

  if (
    pathname.startsWith("/staff/properties/") &&
    pathname.endsWith("/edit")
  ) {
    return "Edit Property";
  }

  if (pathname.startsWith("/staff/properties/")) {
    return "Property Management";
  }

  if (pathname.startsWith("/staff/enquiries/")) {
    return "Enquiry Management";
  }

  return "Staff Workspace";
};

export default function StaffLayout({
  children,
}: StaffLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, loading, logout } = useAdminAuth();

  const isStaff = user?.role === "staff";

  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role === "admin") {
      router.replace("/admin");
      return;
    }

    if (user.role === "agent") {
      router.replace("/agent");
      return;
    }

    if (user.role !== "staff") {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  if (loading || !user || !isStaff) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">
            Verifying staff access...
          </span>
        </div>
      </main>
    );
  }

  const sidebarProps = {
    isOpen: sidebarOpen,
    onClose: () => setSidebarOpen(false),
  };

  const headerProps = {
    title: pageTitle,
    onMenuClick: () => setSidebarOpen(true),
    user,
    onLogout: () => void handleLogout(),
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      <StaffSidebar {...sidebarProps} />

      <div className="min-h-screen lg:pl-72">
        <StaffHeader {...headerProps} />

        <main className="min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
