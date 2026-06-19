import { useEffect, useState } from "react";

export function FlashCountdown({ endsAt, className = "" }: { endsAt: string; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const end = new Date(endsAt).getTime();
  const diff = now === null ? Math.max(0, end - new Date(endsAt).getTime() + 86400000 * 2) : Math.max(0, end - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const block = (n: number, label: string) => (
    <div className="flex flex-col items-center">
      <div className="grid min-w-[2.5rem] place-items-center rounded-md bg-navy px-2 py-1 font-display text-base font-bold tabular-nums text-navy-foreground">
        {String(n).padStart(2, "0")}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {block(d, "Days")}
      {block(h, "Hrs")}
      {block(m, "Min")}
      {block(s, "Sec")}
    </div>
  );
}
