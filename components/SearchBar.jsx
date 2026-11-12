"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar({ placeholder = "Search textbooks, calculators, cycles, lab coats...", initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/marketplace?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/marketplace");
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-campus-muted pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-28 py-3.5 bg-campus-surface rounded-2xl border border-campus-border text-campus-text placeholder-campus-muted text-sm sm:text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-campus-burgundy/30 focus:border-campus-burgundy transition"
        />
        <button
          type="submit"
          className="absolute right-2 px-5 py-2 bg-campus-burgundy text-white text-sm font-medium rounded-xl hover:bg-campus-burgundy-hover transition shadow-sm"
        >
          Search
        </button>
      </div>
    </form>
  );
}
