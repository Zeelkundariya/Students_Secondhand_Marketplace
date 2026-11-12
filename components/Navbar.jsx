"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, PlusCircle, Heart, List, Search, Menu, X, User } from "lucide-react";
import { useUser } from "../lib/userContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { currentUser, switchUser, DEMO_USERS } = useUser();

  const navLinks = [
    { label: "Browse", href: "/marketplace" },
    { label: "Sell Item", href: "/sell", icon: PlusCircle },
    { label: "My Listings", href: "/my-listings", icon: List },
    { label: "Favorites", href: "/favorites", icon: Heart },
  ];

  return (
    <header className="sticky top-0 z-40 bg-campus-surface/95 backdrop-blur-md border-b border-campus-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-campus-burgundy flex items-center justify-center text-white shadow-sm group-hover:bg-campus-burgundy-hover transition">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-campus-burgundy block leading-none">
                CampusMart
              </span>
              <span className="text-[10px] tracking-wider uppercase text-campus-muted font-medium">
                Student Secondhand
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/marketplace"
              className={`text-sm font-medium transition ${
                pathname === "/marketplace"
                  ? "text-campus-burgundy font-semibold"
                  : "text-campus-text/80 hover:text-campus-burgundy"
              }`}
            >
              Browse
            </Link>

            <Link
              href="/favorites"
              className={`flex items-center gap-1.5 text-sm font-medium transition ${
                pathname === "/favorites"
                  ? "text-campus-burgundy font-semibold"
                  : "text-campus-text/80 hover:text-campus-burgundy"
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Favorites</span>
            </Link>

            <Link
              href="/my-listings"
              className={`flex items-center gap-1.5 text-sm font-medium transition ${
                pathname === "/my-listings"
                  ? "text-campus-burgundy font-semibold"
                  : "text-campus-text/80 hover:text-campus-burgundy"
              }`}
            >
              <List className="w-4 h-4" />
              <span>My Listings</span>
            </Link>

            {/* Sell CTA button */}
            <Link
              href="/sell"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-campus-burgundy text-white text-sm font-medium hover:bg-campus-burgundy-hover transition shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell Item</span>
            </Link>

            {/* Demo User Switcher */}
            <div className="relative border-l border-campus-border pl-4 flex items-center gap-2">
              <User className="w-4 h-4 text-campus-muted" />
              <select
                aria-label="Active Demo User"
                value={currentUser?.email || ""}
                onChange={(e) => {
                  const selected = DEMO_USERS.find((u) => u.email === e.target.value);
                  if (selected) switchUser(selected);
                }}
                className="text-xs bg-campus-burgundy-light/60 text-campus-burgundy font-medium px-2 py-1.5 rounded-md border border-campus-border focus:outline-none focus:ring-1 focus:ring-campus-burgundy cursor-pointer"
              >
                {DEMO_USERS.map((user) => (
                  <option key={user.email} value={user.email}>
                    {user.name} ({user.email.split("@")[0]})
                  </option>
                ))}
              </select>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-campus-text hover:bg-campus-burgundy-light/50 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-campus-border bg-campus-surface px-4 pt-3 pb-5 space-y-3">
          <div className="flex flex-col space-y-2">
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

          <div className="pt-2 border-t border-campus-border">
            <label className="block text-xs font-medium text-campus-muted mb-1">
              Active Demo Profile:
            </label>
            <select
              aria-label="Active Demo User (Mobile)"
              value={currentUser?.email || ""}
              onChange={(e) => {
                const selected = DEMO_USERS.find((u) => u.email === e.target.value);
                if (selected) switchUser(selected);
              }}
              className="w-full text-xs bg-campus-burgundy-light/50 text-campus-burgundy font-medium px-2.5 py-2 rounded-md border border-campus-border"
            >
              {DEMO_USERS.map((user) => (
                <option key={user.email} value={user.email}>
                  {user.name} - {user.email}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
