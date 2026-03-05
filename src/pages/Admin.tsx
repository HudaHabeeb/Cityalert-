import { useState } from "react";
import { Shield, Users, FileText, Radio, TrendingUp, AlertTriangle, Plus, Search, MoreVertical, Activity, Zap } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Users", value: "24,532", change: "+12%", icon: Users },
  { label: "Active Stories", value: "156", change: "+8%", icon: FileText },
  { label: "Alerts Sent", value: "23", change: "-5%", icon: Radio },
  { label: "Engagement", value: "89%", change: "+3%", icon: TrendingUp },
];

const staffMembers = [
  { id: "1", name: "Sarah Chen", role: "Editor", status: "active", articles: 45 },
  { id: "2", name: "Mike Johnson", role: "Reporter", status: "active", articles: 32 },
  { id: "3", name: "Emily Davis", role: "Moderator", status: "away", articles: 0 },
  { id: "4", name: "Alex Rivera", role: "Reporter", status: "active", articles: 28 },
  { id: "5", name: "Jordan Lee", role: "Editor", status: "offline", articles: 67 },
];

const pendingReports = [
  { id: "1", title: "Traffic incident on Main St", submittedBy: "citizen_456", time: "10 min ago", priority: "high" },
  { id: "2", title: "Pothole near Central Park", submittedBy: "user_789", time: "25 min ago", priority: "medium" },
  { id: "3", title: "Street light outage", submittedBy: "neighbor_123", time: "1 hour ago", priority: "low" },
];

const Admin = () => {
  const [showAlertModal, setShowAlertModal] = useState(false);

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-display text-2xl lg:text-3xl font-bold gradient-text">
              Control Center
            </h1>
          </div>
          <p className="text-muted-foreground">
            Manage content, users, and emergency alerts
          </p>
        </div>

        <Button className="gap-2 bg-gradient-to-r from-alert-red to-alert-orange hover:opacity-90 shadow-alert btn-shimmer rounded-xl">
          <AlertTriangle className="h-4 w-4" />
          Global Alert
        </Button>
      </div>

      {/* Stats Grid - Blue dominant with green for positive changes */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div 
            key={stat.label} 
            className="glass-card rounded-2xl p-5 hover-lift animate-fade-slide"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/15">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span
                className={cn(
                  "text-xs font-semibold px-2.5 py-1 rounded-full",
                  stat.change.startsWith("+")
                    ? "bg-accent/15 text-accent glow-green"
                    : "bg-alert-red/15 text-alert-red glow-red"
                )}
              >
                {stat.change}
              </span>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Staff Management - Blue dominant */}
        <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-foreground">Staff Management</h2>
              <Button size="sm" className="gap-1.5 bg-gradient-to-r from-accent to-success text-white rounded-xl btn-shimmer">
                <Plus className="h-4 w-4" />
                Add Staff
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search staff members..." className="pl-11 glass-input border-white/10 focus:border-primary/50 rounded-xl" />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Articles</th>
                  <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staffMembers.map((member) => (
                  <tr key={member.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-sm font-semibold text-primary border border-primary/20">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="font-medium text-foreground">{member.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{member.role}</td>
                    <td className="p-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full",
                          member.status === "active" && "bg-accent/15 text-accent",
                          member.status === "away" && "bg-alert-yellow/15 text-alert-yellow",
                          member.status === "offline" && "bg-muted/50 text-muted-foreground"
                        )}
                      >
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            member.status === "active" && "bg-accent animate-pulse",
                            member.status === "away" && "bg-alert-yellow",
                            member.status === "offline" && "bg-muted-foreground"
                          )}
                        />
                        {member.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-medium text-foreground">{member.articles}</td>
                    <td className="p-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-white/10">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Reports */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-foreground">Pending Reports</h2>
            <span className="text-xs bg-alert-yellow/15 text-alert-yellow px-2.5 py-1 rounded-full font-semibold glow-yellow">
              {pendingReports.length} new
            </span>
          </div>
          
          <div className="space-y-3">
            {pendingReports.map((report) => (
              <div
                key={report.id}
                className={cn(
                  "p-4 rounded-xl glass-light hover:glow-primary transition-all duration-300 cursor-pointer",
                  report.priority === "high" && "border-l-2 border-l-alert-red",
                  report.priority === "medium" && "border-l-2 border-l-alert-yellow",
                  report.priority === "low" && "border-l-2 border-l-accent"
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm font-medium text-foreground line-clamp-1">{report.title}</p>
                  <span
                    className={cn(
                      "text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ml-2",
                      report.priority === "high" && "bg-alert-red/15 text-alert-red",
                      report.priority === "medium" && "bg-alert-yellow/15 text-alert-yellow",
                      report.priority === "low" && "bg-accent/15 text-accent"
                    )}
                  >
                    {report.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>by {report.submittedBy}</span>
                  <span>•</span>
                  <span>{report.time}</span>
                </div>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-5 glass-card border-white/10 hover:border-primary/40 hover:glow-primary rounded-xl">
            View All Reports
          </Button>
        </div>
      </div>

      {/* Engagement Heatmap - Neon blue/green accents */}
      <div className="mt-6 glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-primary" />
            <h2 className="font-display font-semibold text-foreground">User Engagement Heatmap</h2>
          </div>
          <Button variant="outline" size="sm" className="glass-card border-white/10 hover:border-primary/40 rounded-lg">
            Last 7 Days
          </Button>
        </div>
        <div className="aspect-[3/1] glass-light rounded-xl flex items-center justify-center border border-white/5">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20">
                <Zap className="h-6 w-6 text-accent animate-pulse" />
              </div>
            </div>
            <p className="text-muted-foreground font-medium">Real-time engagement visualization</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Connect to data source to enable</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Admin;
