import { useState } from "react";
import { Bell, Filter, Radio } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { AlertCard } from "@/components/alerts/AlertCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const filterOptions = [
  { id: "all", label: "All Alerts" },
  { id: "active", label: "Active" },
  { id: "critical", label: "Critical" },
  { id: "resolved", label: "Resolved" },
];

const mockAlerts = [
  {
    id: "1",
    type: "Flash Flood",
    title: "Flash Flood Warning in Downtown Area",
    description: "Heavy rainfall has caused flash flooding in low-lying areas. Avoid unnecessary travel and stay away from streams and drainage channels.",
    location: "Downtown District",
    timestamp: "Active since 2:30 PM",
    severity: "critical" as const,
    isActive: true,
  },
  {
    id: "2",
    type: "Traffic Alert",
    title: "Major Accident on Highway 101",
    description: "Multi-vehicle collision blocking northbound lanes. Emergency crews on scene. Expect 2+ hour delays.",
    location: "Highway 101 North, Mile 45",
    timestamp: "Started 1 hour ago",
    severity: "high" as const,
    isActive: true,
  },
  {
    id: "3",
    type: "Weather Advisory",
    title: "Severe Thunderstorm Watch",
    description: "Conditions favorable for severe thunderstorms this evening. Stay tuned for updates.",
    location: "Metro Area",
    timestamp: "Until 8:00 PM",
    severity: "medium" as const,
    isActive: true,
  },
  {
    id: "4",
    type: "Public Safety",
    title: "Planned Power Outage Notice",
    description: "Scheduled maintenance will affect power in the Riverside neighborhood on Saturday.",
    location: "Riverside Neighborhood",
    timestamp: "Scheduled: Sat 9AM-3PM",
    severity: "low" as const,
    isActive: true,
  },
  {
    id: "5",
    type: "Traffic",
    title: "Road Closure for Street Fair",
    description: "Main Street will be closed between Oak and Elm for the annual street fair.",
    location: "Main Street",
    timestamp: "Resolved 2 days ago",
    severity: "low" as const,
    isActive: false,
  },
];

const Alerts = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredAlerts = mockAlerts.filter((alert) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "active") return alert.isActive;
    if (activeFilter === "critical") return alert.severity === "critical";
    if (activeFilter === "resolved") return !alert.isActive;
    return true;
  });

  const activeAlertCount = mockAlerts.filter((a) => a.isActive).length;
  const criticalCount = mockAlerts.filter((a) => a.severity === "critical").length;

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Bell className="h-6 w-6 text-primary" />
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              Emergency Alerts
            </h1>
          </div>
          <p className="text-muted-foreground">
            Stay safe with real-time notifications for your area
          </p>
        </div>

        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Active Alerts</p>
          <p className="text-2xl font-bold text-foreground">{activeAlertCount}</p>
        </div>
        <div className="bg-alert-red/10 rounded-xl border border-alert-red/30 p-4">
          <p className="text-sm text-alert-red mb-1">Critical</p>
          <p className="text-2xl font-bold text-alert-red">{criticalCount}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Your Areas</p>
          <p className="text-2xl font-bold text-foreground">3</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Last 24 Hours</p>
          <p className="text-2xl font-bold text-foreground">7</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-thin">
        {filterOptions.map((filter) => (
          <Button
            key={filter.id}
            variant={activeFilter === filter.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(filter.id)}
            className={cn(
              "flex-shrink-0",
              activeFilter === filter.id && "shadow-md"
            )}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <AlertCard key={alert.id} {...alert} />
          ))
        ) : (
          <div className="text-center py-12">
            <Radio className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No alerts found
            </h3>
            <p className="text-muted-foreground">
              No alerts match your current filter criteria.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Alerts;
