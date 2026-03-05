import { cn } from "@/lib/utils";

interface NewsSkeletonProps {
  hasImage?: boolean;
}

export const NewsSkeleton = ({ hasImage = true }: NewsSkeletonProps) => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {hasImage && (
        <div className="aspect-video animate-shimmer" />
      )}
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-6 w-24 rounded-full animate-shimmer" />
          <div className="h-6 w-20 rounded-full animate-shimmer" />
        </div>
        <div className="h-6 w-full rounded-lg animate-shimmer" />
        <div className="h-4 w-3/4 rounded-lg animate-shimmer" />
        <div className="h-4 w-1/2 rounded-lg animate-shimmer" />
        <div className="flex items-center gap-4 pt-3">
          <div className="h-4 w-28 rounded-lg animate-shimmer" />
          <div className="h-4 w-20 rounded-lg animate-shimmer" />
        </div>
      </div>
    </div>
  );
};
