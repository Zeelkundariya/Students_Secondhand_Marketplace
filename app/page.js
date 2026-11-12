import Link from "next/link";
import { BookOpen, Laptop, Armchair, PenTool, Package, ArrowRight, ShieldCheck, Sparkles, PlusCircle } from "lucide-react";
import SearchBar from "../components/SearchBar";

export const CATEGORIES = [
  {
    id: "Books",
    name: "Books & Study Material",
    icon: BookOpen,
    desc: "Textbooks, reference books, lecture notes & guides",
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "Electronics",
    name: "Electronics & Gadgets",
    icon: Laptop,
    desc: "Calculators, headphones, chargers, monitors & keyboards",
    color: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: "Furniture",
    name: "Hostel Furniture",
    icon: Armchair,
    desc: "Study tables, desk chairs, organizers & mattress toppers",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    id: "Stationery",
    name: "Stationery & Tools",
    icon: PenTool,
    desc: "Drafters, geometry kits, lab coats & art supplies",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "Other",
    name: "Other Campus Gear",
    icon: Package,
    desc: "Bicycles, kettles, gym gear, dorm lights & accessories",
    color: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-campus-burgundy-light/40 to-transparent pt-12 pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-campus-burgundy-light border border-campus-border text-campus-burgundy text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Verified Student Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-campus-text tracking-tight leading-tight">
            Buy Smart. <span className="text-campus-burgundy">Sell Easy.</span> <br />
            Reuse More.
          </h1>

          <p className="text-base sm:text-lg text-campus-muted max-w-2xl mx-auto leading-relaxed">
            The exclusive second-hand hub for college students. Save money on engineering calculators, textbooks, drafters, and dorm gear right on your campus.
          </p>

          {/* Hero Search */}
          <div className="pt-2">
            <SearchBar />
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/marketplace"
              className="px-6 py-3 rounded-xl bg-campus-burgundy text-white font-medium hover:bg-campus-burgundy-hover transition shadow-sm flex items-center gap-2"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sell"
              className="px-6 py-3 rounded-xl bg-campus-surface border border-campus-border text-campus-text font-medium hover:bg-campus-burgundy-light/50 transition flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-campus-burgundy" />
              <span>Sell Your Product</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Navigation Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-campus-text">Shop by Category</h2>
            <p className="text-sm text-campus-muted">Find exactly what you need for this semester</p>
          </div>
          <Link
            href="/marketplace"
            className="text-sm font-semibold text-campus-burgundy hover:underline flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                href={`/marketplace?category=${encodeURIComponent(cat.id)}`}
                className="group p-5 bg-campus-surface rounded-2xl border border-campus-border hover:border-campus-burgundy/40 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${cat.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-campus-text group-hover:text-campus-burgundy transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-campus-muted mt-1 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-campus-border/60 flex items-center text-xs font-medium text-campus-burgundy">
                  <span>Browse items</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
