import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
    rating: number;
    max?: number;
    className?: string;
    showText?: boolean;
}

export function StarRating({ rating, max = 5, className, showText = false }: StarRatingProps) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = max - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className={cn("flex items-center gap-1", className)}>
            <div className="flex items-center text-yellow-500">
                {[...Array(fullStars)].map((_, i) => (
                    <Star key={`full-${i}`} size={16} fill="currentColor" />
                ))}
                {hasHalfStar && <StarHalf size={16} fill="currentColor" />}
                {[...Array(emptyStars)].map((_, i) => (
                    <Star key={`empty-${i}`} size={16} className="text-muted-foreground" />
                ))}
            </div>
            {showText && (
                <span className="text-sm font-medium text-muted-foreground">
                    ({rating.toFixed(1)})
                </span>
            )}
        </div>
    );
}
