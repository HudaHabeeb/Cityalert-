import { CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type VerificationStatus = "verified" | "pending" | "flagged";

interface VerificationBadgeProps {
  status: VerificationStatus;
  score?: number;
  showLabel?: boolean;
  size?: "sm" | "md";
}

const statusConfig = {
  verified: {
    icon: CheckCircle,
    label: "Verified",
    className: "bg-gray-800/80 backdrop-blur-xl text-verified border-gray-600/30",
    iconClassName: "text-verified",
  },
  pending: {
    icon: Clock,
    label: "Pending",
    className: "bg-gray-800/80 backdrop-blur-xl text-pending border-gray-600/30",
    iconClassName: "text-pending",
  },
  flagged: {
    icon: AlertTriangle,
    label: "Flagged",
    className: "bg-gray-800/80 backdrop-blur-xl text-flagged border-gray-600/30",
    iconClassName: "text-flagged",
  },
};

export const VerificationBadge = ({
  status,
  score,
  showLabel = true,
  size = "sm",
}: VerificationBadgeProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        config.className,
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      <Icon className={cn("flex-shrink-0", config.iconClassName, size === "sm" ? "h-3 w-3" : "h-4 w-4")} />
      {showLabel && <span>{config.label}</span>}
      {score !== undefined && (
        <span className="opacity-70">{score}%</span>
      )}
    </div>
  );
};
