import { useState } from "react";
import { Search, Filter, TrendingUp, Flame, Sparkles, Zap } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsSkeleton } from "@/components/news/NewsSkeleton";
import { CommunityPoll } from "@/components/polls/CommunityPoll";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All News", icon: TrendingUp },
  { id: "breaking", label: "Breaking", icon: Flame },
  { id: "local", label: "Local", icon: null },
  { id: "politics", label: "Politics", icon: null },
  { id: "weather", label: "Weather", icon: null },
  { id: "traffic", label: "Traffic", icon: null },
];

const mockNews = [
  {
    id: "1",
    title: "City Council Approves New Downtown Development Plan",
    excerpt: "The ambitious $50 million project aims to revitalize the historic district with mixed-use buildings and public spaces.",
    category: "Politics",
    location: "Downtown District",
    timestamp: "2 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop",
    verificationStatus: "verified" as const,
    trustScore: 94,
    isBreaking: false,
    commentCount: 45,
  },
  {
    id: "2",
    title: "Breaking: Major Traffic Incident on Highway 101",
    excerpt: "Multiple vehicle collision causing significant delays. Emergency services on scene. Expect 2+ hour delays.",
    category: "Traffic",
    location: "Highway 101 North",
    timestamp: "15 min ago",
    imageUrl: "https://images.unsplash.com/photo-1764684809022-906c2daa23bf?q=80&w=1170&auto=format&fit=crop",
    verificationStatus: "verified" as const,
    trustScore: 98,
    isBreaking: false,
    commentCount: 127,
  },
  {
    id: "3",
    title: "Local Schools Report Record Graduation Rates",
    excerpt: "Community celebrates as graduation rates reach an all-time high of 94% across the district.",
    category: "Education",
    location: "Citywide",
    timestamp: "5 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1767589565213-1daee51888b2?q=80&w=1175&auto=format&fit=crop",
    verificationStatus: "verified" as const,
    trustScore: 91,
    isBreaking: false,
    commentCount: 23,
  },
  {
    id: "4",
    title: "Citizen Reports Unusual Activity Near Park",
    excerpt: "A local resident submitted a field report about suspicious activity. Investigation underway.",
    category: "Community",
    location: "Riverside Park",
    timestamp: "1 hour ago",
    verificationStatus: "pending" as const,
    isBreaking: false,
    commentCount: 8,
  },
  {
    id: "5",
    title: "Weekend Weather: Storms Expected Saturday Evening",
    excerpt: "Meteorologists predict heavy rainfall and possible thunderstorms. Residents advised to prepare.",
    category: "Weather",
    location: "Metro Area",
    timestamp: "3 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&auto=format&fit=crop",
    verificationStatus: "verified" as const,
    trustScore: 88,
    isBreaking: false,
    commentCount: 56,
  },
];

const mockPoll = {
  id: "poll-1",
  question: "Should the city invest in expanding public transportation?",
  options: [
    { id: "opt-1", text: "Yes, prioritize buses", votes: 234 },
    { id: "opt-2", text: "Yes, prioritize rail", votes: 189 },
    { id: "opt-3", text: "No, focus on roads", votes: 87 },
    { id: "opt-4", text: "Need more info", votes: 45 },
  ],
  totalVotes: 555,
};

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="h-6 w-6 text-accent animate-pulse" />
          <h1 className="font-display text-2xl lg:text-3xl font-bold gradient-text">
            Good Morning, Citizen
          </h1>
        </div>
        <p className="text-muted-foreground">
          Stay informed with the latest news from your community
        </p>
      </div>

      {/* Search Bar - Blue dominant */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search news, alerts, topics..."
            className="pl-11 h-12 glass-input border-white/10 focus:border-primary/50 focus:glow-primary rounded-xl"
          />
        </div>
        <Button variant="outline" size="icon" className="h-12 w-12 glass-card border-white/10 hover:border-primary/50 hover:glow-primary rounded-xl">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Category Filters - Blue to Green gradient for active */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-thin">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "flex-shrink-0 gap-1.5 rounded-full px-4 transition-all duration-300 btn-shimmer",
              activeCategory === cat.id
                ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg glow-blue-green border-0"
                : "glass-card border-white/10 hover:border-primary/40 hover:glow-primary"
            )}
          >
            {cat.icon && <cat.icon className="h-3.5 w-3.5" />}
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* News Feed */}
        <div className="lg:col-span-2 space-y-5">
          {isLoading ? (
            <>
              <NewsSkeleton />
              <NewsSkeleton hasImage={false} />
              <NewsSkeleton />
            </>
          ) : (
            mockNews.map((news, index) => (
              <div key={news.id} className="animate-fade-slide" style={{ animationDelay: `${index * 0.1}s` }}>
                <NewsCard {...news} />
              </div>
            ))
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Community Poll */}
          <CommunityPoll {...mockPoll} />

          {/* Trending Topics - Blue dominant */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="font-display font-semibold text-foreground">Trending Now</h3>
            </div>
            <div className="space-y-2">
              {["#DowntownRenewal", "#TrafficUpdate", "#SchoolSuccess", "#WeekendStorms", "#LocalHeroes"].map(
                (topic, index) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between p-3 rounded-xl glass-light hover:glow-primary transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary/60 group-hover:text-primary transition-colors">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-foreground group-hover:gradient-text transition-all">
                        {topic}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {Math.floor(Math.random() * 500 + 50)} posts
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Recent Activity - Green accent */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-accent" />
              <h3 className="font-display font-semibold text-foreground">Your Activity</h3>
            </div>
            <div className="space-y-4">
              <div className="p-3 rounded-xl glass-light border-l-2 border-l-accent">
                <p className="text-sm text-foreground mb-1">You saved an article</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
              <div className="p-3 rounded-xl glass-light border-l-2 border-l-primary">
                <p className="text-sm text-foreground mb-1">You voted on a poll</p>
                <p className="text-xs text-muted-foreground">Yesterday</p>
              </div>
              <div className="p-3 rounded-xl glass-light border-l-2 border-l-accent">
                <p className="text-sm text-foreground mb-1">You submitted a report</p>
                <p className="text-xs text-muted-foreground">3 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
