import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  scoreOutOf10?: number;
  size?: "sm" | "md";
}

export function StarRating({
  rating,
  scoreOutOf10,
  size = "sm",
}: StarRatingProps) {
  const iconSize = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rating >= star;
          const half = !filled && rating >= star - 0.5;
          return (
            <span key={star} className="relative inline-block">
              <Star className={`${iconSize} text-[var(--seyal-border)] fill-[var(--seyal-border)]`} />
              {(filled || half) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? "100%" : "50%" }}
                >
                  <Star className={`${iconSize} text-amber-400 fill-amber-400`} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      <span className="font-mono-num text-xs font-bold text-[#2E2E2E]">
        {rating.toFixed(1)}
      </span>
      {scoreOutOf10 !== undefined && (
        <span className="font-mono-num text-[11px] font-medium text-[#2E2E2E]/65">
          ({scoreOutOf10}/10)
        </span>
      )}
    </div>
  );
}
