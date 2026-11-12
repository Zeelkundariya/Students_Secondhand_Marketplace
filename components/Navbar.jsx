"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, PlusCircle, Heart, List, Search, Menu, X, User, ChevronDown } from "lucide-react";
import { useUser } from "../lib/userContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { currentUser, switchUser, DEMO_USERS } = useUser();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Marketplace", href: "/marketplace" },
    { label: "Favorites", href: "/favorites", icon: Heart },
    { label: "My Listings", href: "/my-listings", icon: List },
  ];

  return (
    <header className="sticky top-0 z-50 bg-campus-surface/95 backdrop-blur-md border-b border-campus-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-campus-burgundy flex items-center justify-center text-white shadow-sm group-hover:bg-campus-burgundy-hover transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-campus-burgundy block leading-none">
                CampusMart
              </span>
              <span className="text-[10px] tracking-wider uppercase text-campus-muted font-medium">
                Student Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-campus-burgundy-light text-campus-burgundy font-semibold"
                      : "text-campus-text hover:text-campus-burgundy hover:bg-campus-burgundy-light/40"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Sell CTA button */}
            <Link
              href="/sell"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-campus-burgundy text-white text-sm font-medium hover:bg-campus-burgundy-hover transition shadow-sm active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell Product</span>
            </Link>

            {/* Demo User Switcher Badge */}
            <div className="relative border-l border-campus-border pl-4 flex items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-campus-burgundy-light flex items-center justify-center text-campus-burgundy">
                <User className="w-3.5 h-3.5" />
              </div>
              <div className="relative">
                <select
                  aria-label="Active Demo User"
                  value={currentUser?.email || ""}
                  onChange={(e) => {
                    const selected = DEMO_USERS.find((u) => u.email === e.target.value);
                    if (selected) switchUser(selected);
                  }}
                  className="text-xs bg-campus-surface text-campus-text font-medium px-2 py-1 rounded-md border border-campus-border focus:outline-none focus:ring-1 focus:ring-campus-burgundy cursor-pointer hover:border-campus-burgundy/50 pr-6 appearance-none"
                >
                  {DEMO_USERS.map((user) => (
                    <option key={user.email} value={user.email}>
                      {user.name} ({user.email.split("@")[0]})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-campus-muted pointer-events-none absolute right-1.5 top-2" />
              </div>
            </div>
          </nav>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/sell"
              className="px-3 py-1.5 rounded-lg bg-campus-burgundy text-white text-xs font-medium"
            >
              Sell
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-campus-text hover:bg-campus-burgundy-light/60 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-campus-border bg-campus-surface px-4 pt-3 pb-5 space-y-3 animate-in slide-in-from-top-2 duration-150 shadow-lg">
          <div className="flex flex-col space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === "/" ? "bg-campus-burgundy-light text-campus-burgundy font-semibold" : "text-campus-text"
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                    pathname === link.href
                      ? "bg-campus-burgundy text-white"
                      : "text-campus-text hover:bg-campus-burgundy-light/50"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-campus-border">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-campus-muted mb-1.5">
              Active Student Profile
            </label>
            <select
              aria-label="Active Student Profile (Mobile)"
              value={currentUser?.email || ""}
              onChange={(e) => {
                const selected = DEMO_USERS.find((u) => u.email === e.target.value);
                if (selected) switchUser(selected);
              }}
              className="w-full text-xs bg-campus-burgundy-light/40 text-campus-text font-medium px-3 py-2 rounded-lg border border-campus-border"
            >
              {DEMO_USERS.map((user) => (
                <option key={user.email} value={user.email}>
                  {user.name} – {user.email}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
