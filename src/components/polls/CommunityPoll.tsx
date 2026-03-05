import { useState } from "react";
import { BarChart3, Users, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

interface CommunityPollProps {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  hasVoted?: boolean;
  userVote?: string;
}

export const CommunityPoll = ({
  question,
  options,
  totalVotes,
  hasVoted: initialHasVoted = false,
  userVote: initialUserVote,
}: CommunityPollProps) => {
  const [hasVoted, setHasVoted] = useState(initialHasVoted);
  const [userVote, setUserVote] = useState(initialUserVote);
  const [pollOptions, setPollOptions] = useState(options);
  const [voteCount, setVoteCount] = useState(totalVotes);

  const handleVote = (optionId: string) => {
    if (hasVoted) return;
    
    setPollOptions((prev) =>
      prev.map((opt) =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      )
    );
    setVoteCount((prev) => prev + 1);
    setUserVote(optionId);
    setHasVoted(true);
  };

  const getPercentage = (votes: number) => {
    return voteCount > 0 ? Math.round((votes / voteCount) * 100) : 0;
  };

  return (
    <div className="glass-card rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-start gap-3 mb-5">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0 border border-primary/20">
          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-accent flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" />
            Community Poll
          </span>
          <h4 className="font-display font-semibold text-foreground mt-1">{question}</h4>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-5">
        {pollOptions.map((option) => {
          const percentage = getPercentage(option.votes);
          const isSelected = userVote === option.id;

          return (
            <button
              key={option.id}
              onClick={() => handleVote(option.id)}
              disabled={hasVoted}
              className={cn(
                "relative w-full text-left p-4 rounded-xl border transition-all duration-500 overflow-hidden group",
                hasVoted
                  ? "cursor-default"
                  : "cursor-pointer hover:border-primary/40 hover:glow-primary",
                isSelected
                  ? "border-accent/50 glass-light glow-accent"
                  : "border-white/10 glass-card"
              )}
            >
              {/* Progress Bar - Blue to Green gradient */}
              {hasVoted && (
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 transition-all duration-700 ease-out",
                    isSelected 
                      ? "bg-gradient-to-r from-primary/25 to-accent/25" 
                      : "bg-white/5"
                  )}
                  style={{ width: `${percentage}%` }}
                />
              )}

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isSelected && (
                    <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                  )}
                  <span className={cn(
                    "text-sm font-medium transition-colors",
                    isSelected ? "text-accent" : "text-foreground"
                  )}>
                    {option.text}
                  </span>
                </div>
                {hasVoted && (
                  <span className={cn(
                    "text-sm font-bold",
                    isSelected ? "text-accent" : "text-muted-foreground"
                  )}>
                    {percentage}%
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Users className="h-3.5 w-3.5 text-primary" />
        <span>{voteCount.toLocaleString()} community votes</span>
      </div>
    </div>
  );
};
