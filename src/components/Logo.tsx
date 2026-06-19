import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2 ${className}`} aria-label="Jydes Digital home">
      <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl gradient-accent text-white shadow-glow">
        <span className="font-display text-lg font-bold leading-none">J</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-electric ring-2 ring-background" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-foreground">
          Jydes<span className="text-electric">.</span>Digital
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
          Your Trusted Technology Partner
        </span>
      </div>
    </Link>
  );
}
