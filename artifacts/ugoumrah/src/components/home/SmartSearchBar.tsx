import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Tag, Search } from "lucide-react";
import { motionTokens } from "@/lib/design-tokens";

const fields = [
  {
    id: "destination",
    icon: MapPin,
    label: "Where to?",
    placeholder: "Makkah, Madinah...",
    type: "text",
  },
  {
    id: "dates",
    icon: Calendar,
    label: "Travel Dates",
    placeholder: "Select dates",
    type: "text",
  },
  {
    id: "travelers",
    icon: Users,
    label: "Travelers",
    placeholder: "2 Adults",
    type: "text",
  },
  {
    id: "packageType",
    icon: Tag,
    label: "Package Type",
    placeholder: "All Packages",
    type: "text",
  },
];

export function SmartSearchBar() {
  const [values, setValues] = useState<Record<string, string>>({});

  return (
    <motion.div
      className="relative z-20 mx-auto -mt-[44px] w-full max-w-[1440px] px-6 sm:px-10"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.slow, delay: 0.55, ease: motionTokens.ease.entrance }}
    >
      <div
        className="flex items-center gap-0 rounded-[20px] border overflow-hidden"
        style={{
          background: "rgba(8,16,26,0.82)",
          borderColor: "rgba(255,255,255,0.10)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.50)",
          backdropFilter: "blur(20px)",
        }}
      >
        {fields.map((field, i) => {
          const Icon = field.icon;
          return (
            <div
              key={field.id}
              className="flex flex-1 items-center gap-3 px-5 py-4"
              style={{
                borderRight: i < fields.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <Icon className="h-4 w-4 shrink-0" style={{ color: "#D4AF37" }} />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {field.label}
                </span>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={values[field.id] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  className="mt-0.5 w-full bg-transparent text-[13px] font-medium text-white outline-none placeholder:text-white/40"
                />
              </div>
            </div>
          );
        })}

        {/* Search button */}
        <div className="px-4 py-3 shrink-0">
          <button
            type="button"
            className="flex h-[48px] w-[48px] items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{
              background: "linear-gradient(135deg,#f3c969,#d4af37)",
              boxShadow: "0 4px 16px rgba(212,175,55,0.40)",
              color: "#08101a",
            }}
          >
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
