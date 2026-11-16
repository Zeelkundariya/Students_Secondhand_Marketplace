import ProductForm from "../../components/ProductForm";
import { PlusCircle, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Sell an Item – CampusMart",
  description: "List your unused college textbooks, engineering calculators, stationery, and hostel gear for sale.",
};

export default function SellPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="border-b border-campus-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-campus-burgundy uppercase tracking-wider mb-1">
            <PlusCircle className="w-4 h-4" />
            <span>Create a New Campus Listing</span>
          </div>
          <h1 className="text-3xl font-extrabold text-campus-text">List Your Product</h1>
          <p className="text-sm text-campus-muted mt-1">
            Connect directly with students on campus who need your pre-loved academic gear
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-campus-burgundy-light/40 border border-campus-border text-xs text-campus-burgundy font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>Zero Commission Campus Trade</span>
        </div>
      </div>

      {/* Sell Form */}
      <ProductForm />
    </div>
  );
}
