import { Star, BadgeCheck } from "lucide-react";

export default function ProductReviews({ product, reviews }) {
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const maxCount = Math.max(1, ...breakdown.map((b) => b.count));

  return (
    <div className="grid lg:grid-cols-[240px_1fr] gap-8">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <span className="text-4xl font-body font-semibold text-text">{product.rating}</span>
          <div>
            <div className="flex items-center gap-0.5 text-warning">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill={i < Math.round(product.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <p className="text-xs text-text-faint mt-0.5">{product.reviewCount} reviews</p>
          </div>
        </div>
        <div className="space-y-1.5 mt-5">
          {breakdown.map(({ star, count }) => (
            <div key={star} className="flex items-center gap-2 text-xs text-text-faint">
              <span className="w-8 font-mono">{star}★</span>
              <div className="flex-1 h-1.5 rounded-full bg-surface-3 overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${(count / maxCount) * 100}%` }} />
              </div>
              <span className="w-4 text-right font-mono">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {reviews.map((r) => (
          <div key={r.id} className="pb-5 border-b border-border-subtle last:border-b-0">
            <div className="flex items-center gap-0.5 text-warning mb-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} fill={i < r.rating ? "currentColor" : "none"} />
              ))}
            </div>
            <p className="text-sm font-medium text-text mb-1">{r.title}</p>
            <p className="text-sm text-text-muted leading-relaxed mb-2">{r.comment}</p>
            <div className="flex items-center gap-2 text-xs text-text-faint">
              <span>{r.name}</span>
              {r.verified && (
                <span className="flex items-center gap-1 text-success">
                  <BadgeCheck size={12} /> Verified Purchase
                </span>
              )}
              <span>· {r.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}