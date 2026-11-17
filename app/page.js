import Link from "next/link";
import { BookOpen, Laptop, Armchair, PenTool, Package, ArrowRight, ShieldCheck, Sparkles, PlusCircle, CheckCircle2 } from "lucide-react";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

export const CATEGORIES = [
  {
    id: "Books",
    name: "Books & Study Material",
    icon: BookOpen,
    desc: "Textbooks, reference books, lecture notes & guides",
    color: "bg-rose-50 text-[#4A1525] border-rose-200",
  },
  {
    id: "Electronics",
    name: "Electronics & Gadgets",
    icon: Laptop,
    desc: "Calculators, headphones, chargers, monitors & keyboards",
    color: "bg-orange-50 text-[#E0876A] border-orange-200",
  },
  {
    id: "Furniture",
    name: "Hostel Furniture",
    icon: Armchair,
    desc: "Study tables, desk chairs, organizers & mattress toppers",
    color: "bg-stone-100 text-stone-800 border-stone-300",
  },
  {
    id: "Stationery",
    name: "Stationery & Tools",
    icon: PenTool,
    desc: "Drafters, geometry kits, lab coats & art supplies",
    color: "bg-purple-50 text-[#4A1525] border-purple-200",
  },
  {
    id: "Other",
    name: "Other Campus Gear",
    icon: Package,
    desc: "Bicycles, kettles, gym gear, dorm lights & accessories",
    color: "bg-amber-50 text-[#C97255] border-amber-200",
  },
];

// Sample featured previews for landing page
const SAMPLE_FEATURED = [
  {
    _id: "demo-1",
    name: "Casio FX-991EX Scientific Calculator (Mint Condition)",
    price: 950,
    originalPrice: 1550,
    category: "Electronics",
    condition: "Like New",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Zeel K.",
    location: "Engineering Hostel B",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "demo-2",
    name: "Higher Engineering Mathematics by B.S. Grewal (44th Ed)",
    price: 450,
    originalPrice: 890,
    category: "Books",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Priya S.",
    location: "Library Quad",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "demo-3",
    name: "Mini Drafter + Compass Engineering Graphics Kit",
    price: 320,
    originalPrice: 750,
    category: "Stationery",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Rahul M.",
    location: "Mechanical Block",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "demo-4",
    name: "Hero Sprint 21-Speed Campus Bicycle (With Lock)",
    price: 2800,
    originalPrice: 6500,
    category: "Other",
    condition: "Fair",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Amit V.",
    location: "Hostel 4 Cycle Stand",
    createdAt: new Date().toISOString(),
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4EAEF]/60 via-campus-bg to-transparent pt-14 pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-campus-primary-light border border-campus-border text-campus-primary text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-campus-accent" />
            <span>Campus Verified Student Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-campus-text tracking-tight leading-tight">
            Buy Smart. <span className="text-campus-primary">Sell Easy.</span> <br />
            <span className="text-campus-accent">Reuse More.</span>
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
              className="px-6 py-3.5 rounded-xl bg-campus-primary text-white font-medium hover:bg-campus-primary-hover transition shadow-sm flex items-center gap-2"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sell"
              className="px-6 py-3.5 rounded-xl bg-campus-surface border border-campus-border text-campus-text font-medium hover:bg-campus-primary-light/50 transition flex items-center gap-2 shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-campus-accent" />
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
            className="text-sm font-semibold text-campus-primary hover:underline flex items-center gap-1"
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
                className="group p-5 bg-campus-surface rounded-2xl border border-campus-border hover:border-campus-primary/50 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${cat.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-campus-text group-hover:text-campus-primary transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-campus-muted mt-1 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-campus-border/60 flex items-center text-xs font-medium text-campus-primary">
                  <span>Browse items</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-campus-text">Featured Campus Deals</h2>
            <p className="text-sm text-campus-muted">Hand-picked student bargains available right now</p>
          </div>
          <Link
            href="/marketplace"
            className="text-sm font-semibold text-campus-primary hover:underline flex items-center gap-1"
          >
            <span>See more items</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {SAMPLE_FEATURED.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose CampusMart / Student Benefits Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-campus-surface border border-campus-border shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-campus-primary-light flex items-center justify-center shrink-0 text-campus-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-campus-text text-base">Campus-Only Network</h4>
                <p className="text-xs sm:text-sm text-campus-muted mt-1 leading-relaxed">
                  Meet directly at the campus canteen, library, or hostel gate. No risky parcel shipments or fraud.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-campus-primary-light flex items-center justify-center shrink-0 text-campus-primary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-campus-text text-base">Direct Peer Negotiation</h4>
                <p className="text-xs sm:text-sm text-campus-muted mt-1 leading-relaxed">
                  Send enquiries, offer custom student-friendly prices, or exchange semester books for free.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0 text-campus-accent">
                <PlusCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-campus-text text-base">Zero Seller Fees</h4>
                <p className="text-xs sm:text-sm text-campus-muted mt-1 leading-relaxed">
                  100% free for all students. Keep every rupee you make when passing on your old course materials.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sell Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-campus-primary text-white p-8 sm:p-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Got unused textbooks or dorm gear?
            </h3>
            <p className="text-white/80 text-sm sm:text-base">
              Turn your pre-loved books, drafter, or gadgets into quick cash in under 2 minutes. Your juniors are looking for them!
            </p>
          </div>
          <Link
            href="/sell"
            className="px-6 py-3.5 rounded-xl bg-campus-accent text-white font-semibold hover:bg-campus-accent-hover transition shrink-0 shadow-md"
          >
            Start Selling Now
          </Link>
        </div>
      </section>
    </div>
  );
}
