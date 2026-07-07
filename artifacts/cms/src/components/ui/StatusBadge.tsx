export default function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    published: "bg-green-500/15 text-green-600 border-green-500/30",
    draft: "bg-amber-500/15 text-amber-600 border-amber-500/30",
    archived: "bg-slate-500/15 text-slate-500 border-slate-500/30",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${colors[status] ?? colors.draft}`}>
      {status}
    </span>
  );
}
