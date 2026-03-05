import { MapPin, Clock, Bookmark, Share2, MessageCircle } from "lucide-react";
import { VerificationBadge } from "./VerificationBadge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NewsCardProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  location: string;
  timestamp: string;
  imageUrl?: string;
  verificationStatus: "verified" | "pending" | "flagged";
  trustScore?: number;
  isBreaking?: boolean;
  commentCount?: number;
}

export const NewsCard = ({
  title,
  excerpt,
  category,
  location,
  timestamp,
  imageUrl,
  verificationStatus,
  trustScore,
  isBreaking = false,
  commentCount = 0,
}: NewsCardProps) => {
  // Determine glow class based on status
  const getStatusGlow = () => {
    if (isBreaking) return "glow-red";
    switch (verificationStatus) {
      case "verified": return "glow-green";
      case "pending": return "glow-yellow";
      case "flagged": return "glow-red";
      default: return "";
    }
  };

  return (
    <article className={cn(
      "group glass-card rounded-2xl overflow-hidden transition-all duration-500 hover-lift",
      getStatusGlow()
    )}>
      {/* Image */}
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          
          {isBreaking && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-alert-red to-alert-orange text-white text-xs font-bold uppercase px-3 py-1.5 rounded-full shadow-alert animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                Breaking
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <VerificationBadge status={verificationStatus} score={trustScore} />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Category & Meta */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/15 px-3 py-1 rounded-full border border-primary/20">
            {category}
          </span>
          {!imageUrl && (
            <VerificationBadge status={verificationStatus} score={trustScore} size="sm" />
          )}
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-foreground leading-tight mb-2 group-hover:gradient-text transition-all duration-300 line-clamp-2">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {excerpt}
        </p>

        {/* Location & Time */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary/70" />
            {location}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary/70" />
            {timestamp}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg">
              <MessageCircle className="h-4 w-4 mr-1" />
              <span className="text-xs">{commentCount}</span>
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
