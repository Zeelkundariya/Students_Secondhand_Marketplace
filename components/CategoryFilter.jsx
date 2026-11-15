"use client";

import { CATEGORIES } from "../lib/validations";

export default function CategoryFilter({
  selectedCategory = "All",
  onSelectCategory,
}) {
  const options = ["All", ...CATEGORIES];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {options.map((cat) => {
        const isActive = selectedCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all border ${
              isActive
                ? "bg-campus-burgundy text-white border-campus-burgundy shadow-sm"
                : "bg-campus-surface text-campus-text border-campus-border hover:border-campus-burgundy/40 hover:bg-campus-burgundy-light/30"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
