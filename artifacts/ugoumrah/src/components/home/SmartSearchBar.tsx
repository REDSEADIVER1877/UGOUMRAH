import { useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { MapPin, Calendar, Users, Package, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { motionTokens } from "@/lib/design-tokens";

interface SearchField {
  id: string;
  icon: typeof MapPin;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type: "text" | "date" | "number" | "select";
  placeholder?: string;
  options?: string[];
}

/**
 * Floating "Smart Search" card that overlaps the bottom edge of the hero.
 * Purely presentational for now; navigates to /packages with a query.
 */
export function SmartSearchBar() {
  const [, navigate] = useLocation();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("");
  const [packageType, setPackageType] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (date) params.set("date", date);
    if (travelers) params.set("travelers", travelers);
    if (packageType) params.set("package", packageType);
    navigate(`/packages${params.toString() ? `?${params.toString()}` : ""}`);
  }

  const fields: SearchField[] = [
    {
      id: "destination",
      icon: MapPin,
      label: "Where to?",
      value: destination,
      onChange: setDestination,
      type: "text",
      placeholder: "Makkah, Madinah...",
    },
    {
      id: "date",
      icon: Calendar,
      label: "Travel dates",
      value: date,
      onChange: setDate,
      type: "date",
    },
    {
      id: "travelers",
      icon: Users,
      label: "Travelers",
      value: travelers,
      onChange: setTravelers,
      type: "number",
      placeholder: "2 Adults",
    },
    {
      id: "package",
      icon: Package,
      label: "Package type",
      value: packageType,
      onChange: setPackageType,
      type: "select",
      options: ["All packages", "Economy", "Premium", "VIP"],
    },
  ];

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: motionTokens.duration.slow, delay: 0.2, ease: motionTokens.ease.entrance }}
      className="relative z-20 mx-auto -mt-16 grid w-full max-w-6xl grid-cols-1 gap-4 rounded-[24px] border p-5 backdrop-blur-[20px] sm:-mt-20 sm:grid-cols-2 sm:p-6 lg:grid-cols-[repeat(4,1fr)_auto]"
      style={{
        background: "var(--home-bg-card)",
        borderColor: "var(--home-border-glass)",
        boxShadow: "var(--home-shadow-card)",
      }}
    >
      {fields.map((field) => (
        <label key={field.id} className="flex items-center gap-3 rounded-[16px] px-3 py-2">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{ background: "rgba(212, 175, 55, 0.12)", color: "var(--home-gold-primary)" }}
          >
            <field.icon className="h-4 w-4" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-[var(--home-text-muted)]">{field.label}</span>
            {field.type === "select" ? (
              <select
                className="w-full appearance-none truncate bg-transparent text-sm text-[var(--home-text-primary)] outline-none [color-scheme:dark]"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                aria-label={field.label}
              >
                {field.options?.map((opt) => (
                  <option key={opt} value={opt} className="text-[var(--home-bg-primary)]">
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                className="w-full truncate bg-transparent text-sm text-[var(--home-text-primary)] outline-none placeholder:text-[var(--home-text-muted)] [color-scheme:dark]"
                type={field.type}
                min={field.type === "number" ? 1 : undefined}
                placeholder={field.placeholder}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                aria-label={field.label}
              />
            )}
          </span>
        </label>
      ))}

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-[var(--home-bg-primary)] transition-transform hover:-translate-y-0.5 sm:col-span-2 lg:col-span-1"
        style={{
          background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))",
          boxShadow: "var(--home-shadow-gold)",
        }}
      >
        Search
        <ArrowRight className="h-4 w-4" />
      </button>
    </motion.form>
  );
}
