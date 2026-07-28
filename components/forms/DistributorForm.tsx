"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  businessType: z.string().min(1, "Please select a business type"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const businessTypes = [
  "Wholesale Distributor",
  "Regional Distributor",
  "Area Distributor",
  "Retail Chain",
  "Institutional Buyer",
  "Other",
];

const states = [
  "Gujarat", "Maharashtra", "Rajasthan", "Madhya Pradesh", "Uttar Pradesh",
  "Delhi", "Karnataka", "Tamil Nadu", "Telangana", "West Bengal", "Other",
];

export default function DistributorForm({ type = "distributor" }: { type?: "distributor" | "retailer" }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      const res = await fetch(`/api/${type}-lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to submit application. Please try again.");
      }

      const json = await res.json();
      if (json.error) {
        throw new Error(json.error);
      }

      setSubmitted(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-bold text-dark mb-2">Application Received!</h3>
        <p className="text-gray-500">
          Thank you for your interest. Our team will contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center">
          {serverError}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Full Name *</label>
          <input
            {...register("name")}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">Mobile Number *</label>
          <input
            {...register("mobile")}
            type="tel"
            maxLength={10}
            placeholder="10-digit mobile number"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm"
            onInput={(e) => {
              e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "").slice(0, 10);
            }}
          />
          {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">City *</label>
          <input
            {...register("city")}
            placeholder="Your city"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm"
          />
          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">State *</label>
          <select
            {...register("state")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm bg-white"
          >
            <option value="">Select state</option>
            {states.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">Business Type *</label>
        <select
          {...register("businessType")}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm bg-white"
        >
          <option value="">Select business type</option>
          {businessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.businessType && <p className="text-red-500 text-xs mt-1">{errors.businessType.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">Message (optional)</label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="Tell us about your business or any questions..."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-base shadow-xl shadow-orange-200 hover:shadow-orange-300 hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
        ) : (
          "Submit Application →"
        )}
      </button>
    </form>
  );
}
