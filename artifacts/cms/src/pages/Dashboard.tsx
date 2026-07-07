import PageHeader from "@/components/ui/PageHeader";

const tiles = [
  { label: "Destinations", icon: "🌍", href: "/destinations", color: "bg-blue-500/10 border-blue-500/20 text-blue-600" },
  { label: "Countries", icon: "🗺", href: "/countries", color: "bg-green-500/10 border-green-500/20 text-green-600" },
  { label: "Cities", icon: "🏙", href: "/cities", color: "bg-purple-500/10 border-purple-500/20 text-purple-600" },
  { label: "Landmarks", icon: "🕌", href: "/resources", color: "bg-orange-500/10 border-orange-500/20 text-orange-600" },
  { label: "Experiences", icon: "✨", href: "/experiences", color: "bg-pink-500/10 border-pink-500/20 text-pink-600" },
  { label: "Accommodations", icon: "🏨", href: "/accommodations", color: "bg-teal-500/10 border-teal-500/20 text-teal-600" },
  { label: "Umrah Hotels", icon: "🕋", href: "/umrah-hotels", color: "bg-amber-500/10 border-amber-500/20 text-amber-600" },
  { label: "Faith Journey", icon: "📖", href: "/faith-journey", color: "bg-indigo-500/10 border-indigo-500/20 text-indigo-600" },
  { label: "Tours", icon: "🚌", href: "/tours", color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-600" },
  { label: "Packages", icon: "📦", href: "/packages", color: "bg-rose-500/10 border-rose-500/20 text-rose-600" },
];

export default function Dashboard() {
  return (
    <div className="p-6">
      <PageHeader
        title="Dashboard"
        description="Welcome to the UGOUmrah content management system"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {tiles.map(({ label, icon, href, color }) => (
          <a
            key={href}
            href={import.meta.env.BASE_URL.replace(/\/$/, "") + href}
            className={`border rounded-xl p-4 flex flex-col items-center gap-2 hover:scale-[1.02] transition-transform cursor-pointer ${color}`}
          >
            <span className="text-3xl">{icon}</span>
            <span className="text-sm font-medium text-foreground">{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
