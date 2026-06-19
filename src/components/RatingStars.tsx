import { Star } from "lucide-react";

export function RatingStars({ value, size = 14, showValue = false, count }: { value: number; size?: number; showValue?: boolean; count?: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full || (i === full && half);
          return (
            <Star
              key={i}
              size={size}
              className={filled ? "fill-warning text-warning" : "text-muted-foreground/40"}
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      {showValue && <span className="text-xs font-medium text-foreground">{value.toFixed(1)}</span>}
      {count !== undefined && <span className="text-xs text-muted-foreground">({count.toLocaleString()})</span>}
    </div>
  );
}
