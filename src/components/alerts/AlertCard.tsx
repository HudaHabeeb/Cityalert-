import { MapPin, Clock, AlertTriangle, Radio, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type AlertSeverity = "critical" | "high" | "medium" | "low";

interface AlertCardProps {
  id: string;
  type: string;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  severity: AlertSeverity;
  isActive?: boolean;
}

const severityConfig = {
  critical: {
    containerClass: "glass-card glow-red border-alert-red/30",
    badgeClass: "bg-gradient-to-r from-alert-red to-alert-orange text-white",
    iconClass: "text-alert-red",
    bgClass: "bg-alert-red/20",
  },
  high: {
    containerClass: "glass-card glow-orange border-alert-orange/30",
    badgeClass: "bg-gradient-to-r from-alert-orange to-alert-yellow text-white",
    iconClass: "text-alert-orange",
    bgClass: "bg-alert-orange/20",
  },
  medium: {
    containerClass: "glass-card glow-yellow border-alert-yellow/30",
    badgeClass: "bg-alert-yellow text-alert-yellow-foreground",
    iconClass: "text-alert-yellow",
    bgClass: "bg-alert-yellow/20",
  },
  low: {
    containerClass: "glass-card glow-green border-alert-green/30",
    badgeClass: "bg-alert-green text-white",
    iconClass: "text-alert-green",
    bgClass: "bg-alert-green/20",
  },
};

export const AlertCard = ({
  type,
  title,
  description,
  location,
  timestamp,
  severity,
  isActive = true,
}: AlertCardProps) => {
  const config = severityConfig[severity];

  return (
    <div
      className={cn(
        "rounded-2xl p-5 transition-all duration-500 hover-lift",
        config.containerClass,
        isActive && severity === "critical" && "animate-pulse-alert"
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0 backdrop-blur-sm",
            config.bgClass
          )}
        >
          {severity === "critical" ? (
            <Radio className={cn("h-6 w-6", config.iconClass)} />
          ) : (
            <AlertTriangle className={cn("h-6 w-6", config.iconClass)} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={cn(
                "text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full",
                config.badgeClass
              )}
            >
              {type}
            </span>
            {isActive && (
              <span className="flex items-center gap-1.5 text-xs text-foreground/80">
                <span className={cn("w-2 h-2 rounded-full animate-pulse", config.bgClass)} />
                Active
              </span>
            )}
          </div>

          <h4 className="font-display font-semibold text-foreground mb-1.5">{title}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {description}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {timestamp}
            </span>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="flex-shrink-0 h-10 w-10 rounded-xl hover:bg-white/10">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};
