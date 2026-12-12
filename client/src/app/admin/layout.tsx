"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

import useAdminAuth from "@/hooks/useAdminAuth";

import type { ReactNode } from "react";

interface AdminLayoutProps {
  children: ReactNode;
}

const getPageTitle = (pathname: string): string => {
  const routes: Record<string, string> = {
    "/admin": "Dashboard",
    "/admin/properties": "Properties",
    "/admin/enquiries": "Enquiries",
    "/admin/users": "Team Members",
    "/admin/settings": "Settings",
  };

  if (routes[pathname]) {
    return routes[pathname];
  }

  if (pathname.startsWith("/admin/properties/") && pathname.endsWith("/edit")) {
    return "Edit Property";
  }

  if (pathname.startsWith("/admin/properties/")) {
    return "Property Management";
  }

  if (pathname.startsWith("/admin/enquiries/")) {
    return "Enquiry Management";
  }

  if (pathname.startsWith("/admin/users/")) {
    return "Team Management";
  }

  return "Administration";
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, loading, logout } = useAdminAuth();

  const isAdmin = user?.role === "admin";

  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role === "staff") {
      router.replace("/staff");
      return;
    }

    if (user.role === "agent") {
      router.replace("/agent");
      return;
    }

    if (user.role !== "admin") {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  if (loading || !user || !isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">Verifying administrator access...</span>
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
      <AdminSidebar {...sidebarProps} />

      <div className="min-h-screen lg:pl-72">
        <AdminHeader {...headerProps} />

        <main className="min-h-[calc(100vh-5rem)]">{children}</main>
      </div>
    </div>
  );
}
