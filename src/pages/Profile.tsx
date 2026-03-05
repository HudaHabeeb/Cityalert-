import { useState } from "react";
import { User, MapPin, Bell, Bookmark, Settings, ChevronRight, LogOut } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const savedArticles = [
  {
    id: "1",
    title: "City Council Approves New Downtown Development Plan",
    category: "Politics",
    savedAt: "2 days ago",
  },
  {
    id: "2",
    title: "Local Schools Report Record Graduation Rates",
    category: "Education",
    savedAt: "1 week ago",
  },
  {
    id: "3",
    title: "Weekend Weather: Storms Expected Saturday Evening",
    category: "Weather",
    savedAt: "1 week ago",
  },
];

const notificationSettings = [
  { id: "breaking", label: "Breaking News", description: "Get notified for urgent stories", enabled: true },
  { id: "alerts", label: "Emergency Alerts", description: "Critical safety notifications", enabled: true },
  { id: "local", label: "Local Updates", description: "News from your neighborhood", enabled: true },
  { id: "polls", label: "Community Polls", description: "New polls in your area", enabled: false },
];

const Profile = () => {
  const [notifications, setNotifications] = useState(notificationSettings);

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  };

  return (
    <MainLayout>
      {/* Profile Header */}
      <div className="bg-card rounded-xl border border-border shadow-sm p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground text-2xl font-bold">
            JD
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">John Doe</h1>
            <p className="text-muted-foreground">john.doe@email.com</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              Downtown District
            </div>
          </div>
          <Button variant="outline" size="sm">
            Edit Profile
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">12</p>
            <p className="text-xs text-muted-foreground">Reports Submitted</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">45</p>
            <p className="text-xs text-muted-foreground">Articles Saved</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">8</p>
            <p className="text-xs text-muted-foreground">Polls Answered</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Saved Articles */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <Bookmark className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Saved Articles</h2>
          </div>
          <div className="space-y-3">
            {savedArticles.map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-foreground line-clamp-1">
                    {article.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-primary font-medium">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {article.savedAt}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full mt-3">
            View All Saved
          </Button>
        </div>

        {/* Notification Settings */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="space-y-4">
            {notifications.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {setting.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {setting.description}
                  </p>
                </div>
                <Switch
                  checked={setting.enabled}
                  onCheckedChange={() => toggleNotification(setting.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Location Preferences */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">My Areas</h2>
          </div>
          <div className="space-y-2">
            {["Downtown District", "Riverside Park Area", "University Zone"].map(
              (area, index) => (
                <div
                  key={area}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg",
                    index === 0 ? "bg-primary/10 border border-primary/20" : "bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className={cn("h-4 w-4", index === 0 ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-sm font-medium text-foreground">{area}</span>
                  </div>
                  {index === 0 && (
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                      Primary
                    </span>
                  )}
                </div>
              )
            )}
          </div>
          <Button variant="outline" className="w-full mt-3">
            Add Location
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Settings</h2>
          </div>
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <User className="h-4 w-4" />
              Account Settings
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Bell className="h-4 w-4" />
              Notification Preferences
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;
