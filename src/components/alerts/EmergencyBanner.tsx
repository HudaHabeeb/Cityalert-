import { AlertTriangle, X, MapPin, Radio } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const EmergencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  // This would typically come from a real-time data source
  const hasActiveAlert = true;
  const alertData = {
    type: "Weather Advisory",
    message: "Flash flood warning in Downtown area until 6:00 PM. Avoid low-lying areas.",
    location: "Downtown District",
    severity: "high" as const,
  };

  if (!hasActiveAlert || !isVisible) return null;

  return (
    <div className={cn(
      "sticky top-0 z-30 animate-pulse-alert",
      "bg-gradient-to-r from-alert-red via-alert-red/90 to-alert-orange",
      "shadow-alert"
    )}>
      {/* Animated pulse overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer pointer-events-none" />
      
      <div className="container py-3 relative">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 flex-shrink-0 backdrop-blur-sm animate-pulse">
            <Radio className="h-5 w-5 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-sm text-white">
                {alertData.type}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/80">
                <MapPin className="h-3 w-3" />
                {alertData.location}
              </span>
            </div>
            <p className="text-sm font-medium truncate lg:whitespace-normal text-white">
              {alertData.message}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 h-8 w-8 text-white/80 hover:text-white hover:bg-white/20 rounded-full"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
