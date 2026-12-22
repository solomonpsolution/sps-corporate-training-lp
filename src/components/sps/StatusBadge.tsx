/** Small label next to a workshop date. The status is set per workshop in lib/workshops.ts. */
export function StatusBadge({ status }: { status: "Confirmed" | "Filling up" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${status === "Confirmed" ? "bg-[oklch(0.94_0.06_160)] text-[oklch(0.36_0.09_160)]" : "bg-[oklch(0.94_0.07_85)] text-[oklch(0.42_0.1_60)]"}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {status === "Confirmed" ? "Confirmed" : "Filling Up"}
    </span>
  );
}
