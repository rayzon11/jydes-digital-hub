import { type ReactNode } from "react";

export function PhoneFrame({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[680px] w-[330px] rounded-[3rem] bg-navy p-3 shadow-elevated">
        {/* speaker / dynamic island */}
        <div className="absolute left-1/2 top-5 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-black" />
        {/* side buttons */}
        <div className="absolute -left-0.5 top-28 h-12 w-1 rounded-l bg-navy/80" />
        <div className="absolute -left-0.5 top-48 h-16 w-1 rounded-l bg-navy/80" />
        <div className="absolute -right-0.5 top-36 h-20 w-1 rounded-r bg-navy/80" />
        <div className="relative h-full w-full overflow-hidden rounded-[2.3rem] bg-background">
          <div className="h-full w-full overflow-y-auto no-scrollbar">{children}</div>
        </div>
      </div>
      {label && <p className="font-display text-sm font-semibold text-muted-foreground">{label}</p>}
    </div>
  );
}
