import { Home, Bell, Camera, User } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Bell, label: "Alerts", path: "/alerts" },
  { icon: Camera, label: "Report", path: "/report" },
  { icon: User, label: "Profile", path: "/profile" },
];

export const MobileNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="glass border-t border-white/10">
        <div className="flex items-center justify-around h-16 px-2 safe-area-inset-bottom">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all duration-300",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {/* Active glow background - Blue to Green */}
                {isActive && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/15 to-accent/15 glow-blue-green" />
                )}
                
                <item.icon className={cn(
                  "relative h-5 w-5 transition-all duration-300",
                  isActive && "scale-110 drop-shadow-[0_0_8px_hsla(205,85%,55%,0.6)]"
                )} />
                
                <span className={cn(
                  "relative text-xs font-medium transition-all duration-300",
                  isActive && "font-semibold"
                )}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
