"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  FaPencilAlt,
  FaBook,
  FaClipboardList,
  FaThLarge,
  FaUser
} from "react-icons/fa";

export default function Navbar() {

  const { data: session } = useSession();
  const pathname = usePathname();

  // ✅ Routes where navbar should NOT appear
  const hideNavbarRoutes = [
    "/test",
    "/test/:path*"
  ];

  if (hideNavbarRoutes.some(route => pathname.startsWith(route))) {
    return null;
  }

  const navItems = [

    {
      name: "Dashboard",
      href: "/dashboard",
      icon: FaThLarge,
      color: "text-orange-500",
      bg: "bg-orange-50",
      border: "bg-orange-500"
    },

    {
      name: "Practice",
      href: "/exams",
      icon: FaPencilAlt,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      border: "bg-emerald-500"
    },

    {
      name: "PYP",
      href: "/previous-year-papers",
      icon: FaBook,
      color: "text-purple-500",
      bg: "bg-purple-50",
      border: "bg-purple-500"
    },

    {
      name: "Mocks",
      href: "/mock-tests",
      icon: FaClipboardList,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "bg-blue-500"
    },

    {
      name: "Profile",
      href: "/profile",
      icon: FaUser,
      color: "text-rose-500",
      bg: "bg-rose-50",
      border: "bg-rose-500"
    }

  ];

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <nav className="border-b border-gray-100/50 sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">

        <div className="container mx-auto max-w-7xl px-4 py-3 sm:py-4 flex justify-between items-center">

          <Link
            href="/"
            className="text-xl sm:text-2xl font-black bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent tracking-tight truncate"
          >
            Topperzy
          </Link>
{/* DESKTOP NAV LINKS (only when NOT logged in) */}
{!session && (

  <div className="hidden lg:flex items-center gap-2 bg-white/60 backdrop-blur-md border border-gray-100 rounded-full px-2 py-1 shadow-sm">

    {[
      { name: "Home", href: "/" },
      { name: "PYQs", href: "/previous-year-papers" },
      { name: "Mock Tests", href: "/mock-tests" },
      { name: "Practice Tests", href: "/exams" },
      {name: "Pricing", href: "/pricing"}
    ].map((link) => {

      const isActive =
        link.href === "/"
          ? pathname === "/"
          : pathname.startsWith(link.href);

      return (

        <Link
          key={link.name}
          href={link.href}
          className={`
            relative
            px-4 py-2
            rounded-full
            text-sm font-semibold
            transition-all duration-300
            ${
              isActive
                ? "bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100 hover:text-teal-600"
            }
          `}
        >
          {link.name}
        </Link>

      );

    })}

  </div>

)}

          {session ? (

            <div className="flex items-center gap-3">

              {session.user.image ? (

                <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">

                  <Image
                    src={session.user.image}
                    alt="User"
                    fill
                    className="object-cover"
                  />

                </div>

              ) : (

                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white font-black text-xs sm:text-sm uppercase border-2 border-white">

                  {session.user.name?.[0] || "U"}

                </div>

              )}

            </div>

          ) : (

            <Link
              href="/login"
              className="text-xs sm:text-sm font-bold bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-4 sm:px-6 py-2.5 rounded-full hover:from-teal-500 hover:to-emerald-400 transition-all shadow-md"
            >
              Login
            </Link>

          )}

        </div>

      </nav>


      {/* MOBILE NAVBAR */}

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] px-3 pb-1 pt-1">

        <nav className="bg-white/95 backdrop-blur-xl border border-gray-200/50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.15)] rounded-[2rem] flex items-center justify-between p-1">

          {navItems.map((item) => {

            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (

              <Link
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="relative flex flex-1 flex-col items-center justify-center min-w-0 py-2 group"
              >

                {isActive && (

                  <div
                    className={`absolute -top-1 w-1/2 h-1 ${item.border} rounded-full shadow-lg`}
                  />

                )}

                <div
                  className={`relative p-2 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? `${item.bg} ${item.color} scale-110 -translate-y-1`
                      : "text-gray-400 group-hover:text-gray-600"
                  }`}
                >
                  <Icon className="text-lg" />
                </div>

                <span
                  className={`text-[10px] font-bold mt-0.5 px-1 truncate w-full text-center transition-colors duration-300 ${
                    isActive ? item.color : "text-gray-400"
                  }`}
                >
                  {item.name}
                </span>

              </Link>

            );

          })}

        </nav>

      </div>
    </>
  );
}