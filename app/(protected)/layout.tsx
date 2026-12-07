"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  TrendingUp,
  Building,
  Briefcase,
  Activity,
  Settings,
  Menu,
  HelpCircle,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "@/services/auth/model/hooks/useAuth";
import { useUser } from "@/services/auth/model/hooks/useUser";
import { toast } from "sonner";

const navigation = [
  { name: "لوحة التحكم", href: "/dashboard", icon: LayoutDashboard },
  { name: "السوق", href: "/market", icon: TrendingUp },
  { name: "الاكتتابات", href: "/ipos", icon: Building },
  { name: "المحفظة", href: "/portfolio", icon: Briefcase },
  { name: "النشاط", href: "/activity", icon: Activity },
];

const general = [
  { name: "الإعدادات", href: "/settings", icon: Settings },
  { name: "المساعدة", href: "/help", icon: HelpCircle },
];

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: user, isLoading } = useUser();
  const { logout, isLoggingOut } = useAuth();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.info("تم تسجيل الخروج", {
          description: "تم تسجيل خروجك بأمان.",
        });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-zinc-500">جارٍ التحميل...</div>
      </div>
    );
  }

  if (!user) {
    return null; // This should be handled by page-level protection
  }

  return (
    <div className="flex min-h-screen bg-[#f9efe3] py-5 ps-2 pe-5">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 start-0 z-50 w-80 bg-[#f9efe3] ps-5 py-5 transform transition-transform duration-200 ease-in-out lg:translate-x-0!",
          sidebarOpen
            ? "translate-x-0"
            : "ltr:-translate-x-full rtl:translate-x-full"
        )}
      >
        <div className="flex h-full flex-col bg-white rounded-xl">
          {/* Logo */}
          <div className="flex items-center gap-3 py-10 px-7">
            <img
              src="/images/logo/logo-icon.png"
              alt="الشعار"
              className="h-12 w-12 rounded-lg"
              onError={(e) =>
                (e.currentTarget.src = "https://placehold.co/32x32?text=L")
              }
            />
            <img
              src="/images/logo/logo-name-dark.png"
              alt="العلامة التجارية"
              className="h-8"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>

          {/* Navigation */}
          <div className="py-4 px-5 text-sm font-semibold text-zinc-400">
            القائمة
          </div>
          <nav className="flex-1 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-lg text-sm font-medium transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  <div
                    className={`w-2.5 me-5 h-10 ${isActive ? "bg-[#F2723B]" : "bg-none"
                      } rounded-e-2xl`}
                  ></div>
                  <item.icon
                    className={cn(
                      "h-6 w-6 shrink-0",
                      isActive
                        ? "text-[#F2723B]"
                        : "text-zinc-400 group-hover:text-zinc-600"
                    )}
                  />
                  <div
                    className={`text-xl ${isActive ? "text-zinc-800 font-semibold" : "text-zinc-400"
                      }`}
                  >
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="py-4 px-5 text-sm font-semibold text-zinc-400">
            عام
          </div>
          <nav className="flex-1 space-y-2">
            {general.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-lg text-sm font-medium transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  <div
                    className={`w-2.5 me-5 h-10 ${isActive ? "bg-[#F2723B]" : "bg-none"
                      } rounded-e-2xl`}
                  ></div>
                  <item.icon
                    className={cn(
                      "h-6 w-6 shrink-0",
                      isActive
                        ? "text-[#F2723B]"
                        : "text-zinc-400 group-hover:text-zinc-600"
                    )}
                  />
                  <div
                    className={`text-xl ${isActive ? "text-zinc-800 font-semibold" : "text-zinc-400"
                      }`}
                  >
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-14 w-14 rounded-full bg-orange-100 flex items-center justify-center text-zinc-600 font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-lg font-medium text-zinc-900 truncate">
                  {user.name}
                </p>
                <p className="text-sm text-zinc-500 truncate">{user.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" />
              {isLoggingOut ? "جارٍ تسجيل الخروج..." : "تسجيل الخروج"}
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 ms-80">
        {/* Mobile header */}
        <div className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-zinc-200 bg-white px-4 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-zinc-400 hover:text-zinc-600"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo/logo-icon.png"
              alt="الشعار"
              className="h-6 w-6 rounded"
              onError={(e) =>
                (e.currentTarget.src = "https://placehold.co/24x24?text=L")
              }
            />
            <span className="font-semibold text-zinc-900">
              بورصة المبدعين
            </span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
