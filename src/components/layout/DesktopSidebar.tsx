import { Home, Bell, Camera, User, Shield, TrendingUp, Settings, ChevronLeft, Sparkles } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import cityAlertLogo from "@/assets/cityalert-logo.png";

const mainNavItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Bell, label: "Alerts", path: "/alerts" },
  { icon: Camera, label: "Report", path: "/report" },
  { icon: TrendingUp, label: "Trending", path: "/trending" },
];

const userNavItems = [
  { icon: User, label: "Profile", path: "/profile" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

const adminNavItems = [
  { icon: Shield, label: "Admin", path: "/admin" },
];

export const DesktopSidebar = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const NavItem = ({ item }: { item: typeof mainNavItems[0] }) => {
    const isActive = location.pathname === item.path;
    return (
      <NavLink
        to={item.path}
        className={cn(
          "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300",
          isActive
            ? "glass-light text-primary glow-blue-green"
            : "text-sidebar-foreground/70 hover:glass-light hover:text-sidebar-foreground"
        )}
      >
        {/* Active glow indicator - Blue to Green gradient */}
        {isActive && (
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse-glow" />
        )}
        
        <item.icon className={cn(
          "relative h-5 w-5 flex-shrink-0 transition-all duration-300",
          isActive && "text-primary drop-shadow-[0_0_8px_hsla(205,85%,55%,0.6)]"
        )} />
        
        {!collapsed && (
          <span className={cn(
            "relative font-medium text-sm transition-all duration-300",
            isActive && "text-primary"
          )}>
            {item.label}
          </span>
        )}
        
        {isActive && !collapsed && (
          <Sparkles className="relative ml-auto w-4 h-4 text-accent animate-pulse" />
        )}
      </NavLink>
    );
  };

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col fixed left-0 top-0 h-screen glass-sidebar z-40 transition-all duration-500",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/5">
        <div className={cn(
          "flex items-center justify-center overflow-hidden transition-all duration-300",
          collapsed ? "w-10" : "w-full"
        )}>
          <img 
            src={cityAlertLogo} 
            alt="CityAlert" 
            className={cn(
              "object-contain transition-all duration-300",
              collapsed ? "h-8 w-8" : "h-10 max-w-[180px]"
            )}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
        {/* Main Navigation */}
        <div className="space-y-1">
          {!collapsed && (
            <span className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Navigation
            </span>
          )}
          <nav className="space-y-1 mt-2">
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>

        {/* User Section */}
        <div className="space-y-1">
          {!collapsed && (
            <span className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Account
            </span>
          )}
          <nav className="space-y-1 mt-2">
            {userNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>

        {/* Admin Section */}
        <div className="space-y-1">
          {!collapsed && (
            <span className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Management
            </span>
          )}
          <nav className="space-y-1 mt-2">
            {adminNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </nav>
        </div>
      </div>

      {/* Collapse Button */}
      <div className="p-3 border-t border-white/5">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full justify-center text-muted-foreground hover:text-foreground hover:glass-light btn-shimmer"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform duration-300", collapsed && "rotate-180")} />
          {!collapsed && <span className="ml-2">Collapse</span>}
        </Button>
      </div>
    </aside>
  );
};
