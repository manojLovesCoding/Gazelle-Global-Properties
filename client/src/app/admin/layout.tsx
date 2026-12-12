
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

  if (pathname.startsWith("/admin/properties/") &&
      pathname.endsWith("/edit")) {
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

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    user,
    loading,
    isAuthorized,
    logout,
  } = useAdminAuth();

  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    if (!loading && (!user || !isAuthorized)) {
      router.replace("/login");
    }
  }, [loading, user, isAuthorized, router]);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  if (loading || !user || !isAuthorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="flex items-center gap-3 text-[#123C32]">
          <LoaderCircle className="h-6 w-6 animate-spin" />
          <span className="text-sm">
            Verifying dashboard access...
          </span>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      <AdminSidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
  role={user.role}
/>

      <div className="min-h-screen lg:pl-72">
        <AdminHeader
          title={pageTitle}
          onMenuClick={() => setSidebarOpen(true)}
          user={user}
          onLogout={() => void handleLogout()}
        />

        <main className="min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
