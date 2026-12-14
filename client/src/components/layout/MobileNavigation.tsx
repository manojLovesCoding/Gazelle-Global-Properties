"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function MobileNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#123C32]/15 text-[#123C32] transition-colors hover:bg-[#E7EEE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
      >
        {isOpen ? (
          <X size={21} strokeWidth={1.8} />
        ) : (
          <Menu size={21} strokeWidth={1.8} />
        )}
      </button>

      <div
        id="mobile-navigation-menu"
        aria-hidden={!isOpen}
        className={`absolute right-0 top-full z-50 mt-3 w-[min(88vw,360px)] origin-top-right rounded-sm border border-[#123C32]/10 bg-[#F7F5EF] p-5 shadow-xl transition-all duration-200 ${
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    tabIndex={isOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-sm px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] ${
                      active
                        ? "bg-[#E7EEE8] text-[#123C32]"
                        : "text-[#252B27] hover:bg-[#E7EEE8] hover:text-[#123C32]"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight size={15} className="text-[#C6A15B]" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-[#123C32]/10 pt-4">
            <Link
              href="/contact"
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#123C32] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B5143] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
            >
              Get in Touch
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
