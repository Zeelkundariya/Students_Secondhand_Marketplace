import Link from "next/link";
import { ShoppingBag, Heart, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-campus-surface border-t border-campus-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-campus-burgundy flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-campus-burgundy">CampusMart</span>
            </div>
            <p className="text-sm text-campus-muted leading-relaxed">
              The trusted campus marketplace for students to buy, sell, and reuse textbooks, electronics, and dorm essentials.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-campus-text uppercase tracking-wider mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-campus-muted">
              <li>
                <Link href="/marketplace" className="hover:text-campus-burgundy transition">
                  Browse Marketplace
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=Books" className="hover:text-campus-burgundy transition">
                  Used Textbooks
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=Electronics" className="hover:text-campus-burgundy transition">
                  Gadgets & Electronics
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-campus-burgundy transition">
                  List an Item for Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-campus-text uppercase tracking-wider mb-3">
              Categories
            </h4>
            <ul className="space-y-2 text-sm text-campus-muted">
              <li>
                <Link href="/marketplace?category=Books" className="hover:text-campus-burgundy transition">
                  Books & Notes
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=Stationery" className="hover:text-campus-burgundy transition">
                  Stationery & Drafters
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=Furniture" className="hover:text-campus-burgundy transition">
                  Hostel Furniture
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=Other" className="hover:text-campus-burgundy transition">
                  Cycles & Other Gear
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Campus Safety */}
          <div>
            <h4 className="text-sm font-semibold text-campus-text uppercase tracking-wider mb-3">
              Campus Safety
            </h4>
            <ul className="space-y-2 text-sm text-campus-muted">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-campus-success" />
                <span>Verified student peers</span>
              </li>
              <li className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-campus-burgundy" />
                <span>Zero commission trading</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-campus-pink" />
                <span>Safe campus handovers</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-campus-border flex flex-col sm:flex-row items-center justify-between text-xs text-campus-muted gap-4">
          <p>© {new Date().getFullYear()} CampusMart. Student Secondhand Marketplace Project.</p>
          <div className="flex gap-4">
            <span className="text-campus-muted">Built for college students by students</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
