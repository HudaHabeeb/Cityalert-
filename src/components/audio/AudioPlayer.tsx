import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, X, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import cityAlertLogo from "@/assets/cityalert-logo.png";

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(35);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const speeds = [0.75, 1, 1.25, 1.5, 2];

  const cycleSpeed = () => {
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIndex]);
  };

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed z-40 transition-all duration-500",
        "bottom-20 left-4 right-4 lg:bottom-4 lg:left-auto lg:right-4 lg:w-96"
      )}
    >
      <div className="glass rounded-2xl shadow-xl overflow-hidden border border-white/10">
        {/* Compact View */}
        <div className="p-4 flex items-center gap-4">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex-shrink-0 shadow-lg overflow-hidden">
            <img src={cityAlertLogo} alt="CityAlert" className="w-8 h-8 object-contain" />
            {isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-accent/50 blur-md animate-pulse-glow" />
            )}
          </div>
          
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
            <p className="font-display text-sm font-semibold text-foreground truncate">
              Morning News Briefing
            </p>
            <p className="text-xs text-muted-foreground truncate flex items-center gap-1.5">
              {isPlaying && <Waves className="h-3 w-3 animate-pulse text-accent" />}
              Today's top stories • 5 min
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(
                "h-11 w-11 rounded-xl transition-all duration-300",
                isPlaying 
                  ? "bg-gradient-to-r from-primary/20 to-accent/20 text-primary hover:from-primary/30 hover:to-accent/30 glow-blue-green" 
                  : "text-foreground hover:bg-white/10"
              )}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-0.5" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsVisible(false)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-lg"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress Bar - Blue to Green gradient */}
        <div className="px-4 pb-3">
          <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Expanded Controls */}
        {isExpanded && (
          <div className="px-4 pb-4 pt-2 border-t border-white/5 animate-slide-up">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-lg"
                >
                  <SkipBack className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-lg"
                >
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={cycleSpeed}
                className="text-xs text-muted-foreground hover:text-foreground hover:bg-white/10 px-3 rounded-lg font-medium"
              >
                {playbackSpeed}x
              </Button>

              <div className="flex items-center gap-2 w-24">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <Slider
                  defaultValue={[80]}
                  max={100}
                  step={1}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
