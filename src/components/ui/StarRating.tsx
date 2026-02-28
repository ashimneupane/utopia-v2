import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = 18,
  showValue = false,
  className = "",
}: StarRatingProps) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: maxRating }, (_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i < rating;
        return (
          <Star
            key={i}
            size={size}
            className={
              filled
                ? "fill-gold-500 text-gold-500"
                : half
                  ? "fill-gold-500/50 text-gold-500"
                  : "fill-navy-300 text-navy-300"
            }
          />
        );
      })}
      {showValue && (
        <span className="ml-1.5 text-sm font-medium text-navy-600">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
