import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Search } from "lucide-react";

const fields = [
  {
    id: "from",
    icon: MapPin,
    label: "From",
    placeholder: "Select city",
    defaultValue: "",
  },
  {
    id: "to",
    icon: MapPin,
    label: "To",
    placeholder: "Makkah",
    defaultValue: "Makkah",
  },
  {
    id: "checkin",
    icon: Calendar,
    label: "Check-in",
    placeholder: "Select date",
    defaultValue: "",
  },
  {
    id: "checkout",
    icon: Calendar,
    label: "Check-out",
    placeholder: "Select date",
    defaultValue: "",
  },
  {
    id: "travelers",
    icon: Users,
    label: "Travelers",
    placeholder: "2 Adults",
    defaultValue: "",
  },
];

export function SmartSearchBar() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((f) => [f.id, f.defaultValue]))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay: 0.70, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="flex items-stretch gap-0 rounded-[28px] border overflow-hidden"
        style={{
          background: "rgba(8,16,26,0.82)",
          borderColor: "rgba(255,255,255,0.09)",
          boxShadow: [
            "0 28px 72px rgba(0,0,0,0.58)",
            "0 4px 18px rgba(0,0,0,0.34)",
            "inset 0 1px 1px rgba(255,255,255,0.07)",
          ].join(", "),
          backdropFilter: "blur(28px) saturate(1.5)",
          WebkitBackdropFilter: "blur(28px) saturate(1.5)",
        }}
      >
        {fields.map((field, i) => {
          const Icon = field.icon;
          return (
            <div
              key={field.id}
              className="group flex flex-1 items-center gap-3 px-5 py-[18px] cursor-pointer transition-colors hover:bg-white/[0.03]"
              style={{
                borderRight:
                  i < fields.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
              }}
            >
              <Icon
                className="h-[14px] w-[14px] shrink-0 transition-colors group-hover:opacity-100"
                style={{ color: "#D4AF37", opacity: 0.85, strokeWidth: 1.75 }}
              />
              <div className="flex flex-col min-w-0 gap-[3px]">
                <span
                  className="text-[8.5px] font-semibold uppercase tracking-[0.22em] leading-none"
                  style={{ color: "rgba(255,255,255,0.36)" }}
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
                  className="w-full bg-transparent text-[13px] font-medium text-white outline-none placeholder:text-white/28 leading-snug"
                />
              </div>
            </div>
          );
        })}

        {/* Search button */}
        <div className="flex items-center px-4 py-3 shrink-0">
          <motion.button
            type="button"
            className="flex h-[52px] w-[52px] items-center justify-center rounded-full"
            style={{
              background: "linear-gradient(135deg,#f3c969,#d4af37)",
              boxShadow:
                "0 4px 20px rgba(212,175,55,0.46), 0 0 0 1px rgba(243,201,105,0.24)",
              color: "#08101a",
            }}
            whileHover={{ scale: 1.08, boxShadow: "0 6px 28px rgba(212,175,55,0.62)" } as any}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
          >
            <Search className="h-[18px] w-[18px]" style={{ strokeWidth: 2.25 }} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
