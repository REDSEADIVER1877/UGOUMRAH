import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Tag, Search } from "lucide-react";

const fields = [
  {
    id: "destination",
    icon: MapPin,
    label: "Where to?",
    placeholder: "Makkah, Madinah...",
  },
  {
    id: "dates",
    icon: Calendar,
    label: "Travel Dates",
    placeholder: "Select dates",
  },
  {
    id: "travelers",
    icon: Users,
    label: "Travelers",
    placeholder: "2 Adults",
  },
  {
    id: "packageType",
    icon: Tag,
    label: "Package Type",
    placeholder: "All Packages",
  },
];

export function SmartSearchBar() {
  const [values, setValues] = useState<Record<string, string>>({});

  return (
    <motion.div
      className="relative z-20 mx-auto -mt-[52px] w-full max-w-[1440px] px-6 sm:px-10"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.70, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="flex items-center gap-0 rounded-[26px] border overflow-hidden"
        style={{
          background: "rgba(8,16,26,0.78)",
          borderColor: "rgba(255,255,255,0.08)",
          boxShadow: [
            "0 20px 56px rgba(0,0,0,0.52)",
            "0 2px 12px rgba(0,0,0,0.30)",
            "inset 0 1px 1px rgba(255,255,255,0.06)",
          ].join(", "),
          backdropFilter: "blur(28px) saturate(1.3)",
          WebkitBackdropFilter: "blur(28px) saturate(1.3)",
        }}
      >
        {fields.map((field, i) => {
          const Icon = field.icon;
          return (
            <div
              key={field.id}
              className="flex flex-1 items-center gap-3.5 px-6 py-5"
              style={{
                borderRight:
                  i < fields.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
              }}
            >
              <Icon
                className="h-[15px] w-[15px] shrink-0"
                style={{ color: "#D4AF37", strokeWidth: 1.75 }}
              />
              <div className="flex flex-col min-w-0 gap-0.5">
                <span
                  className="text-[9.5px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "rgba(255,255,255,0.40)" }}
                >
                  {field.label}
                </span>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={values[field.id] ?? ""}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [field.id]: e.target.value }))
                  }
                  className="w-full bg-transparent text-[13.5px] font-medium text-white outline-none placeholder:text-white/35 leading-snug"
                />
              </div>
            </div>
          );
        })}

        {/* Search button */}
        <div className="px-5 py-4 shrink-0">
          <button
            type="button"
            className="flex h-[52px] w-[52px] items-center justify-center rounded-full transition-all hover:scale-105 hover:brightness-110 active:scale-95"
            style={{
              background: "linear-gradient(135deg,#f3c969,#d4af37)",
              boxShadow: "0 4px 20px rgba(212,175,55,0.42), 0 0 0 1px rgba(243,201,105,0.20)",
              color: "#08101a",
            }}
          >
            <Search className="h-[18px] w-[18px]" style={{ strokeWidth: 2.25 }} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
