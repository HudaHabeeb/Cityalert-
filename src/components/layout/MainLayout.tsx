import { ReactNode } from "react";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileNav } from "./MobileNav";
import { EmergencyBanner } from "../alerts/EmergencyBanner";
import { AudioPlayer } from "../audio/AudioPlayer";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen">
      <DesktopSidebar />
      
      {/* Main Content Area */}
      <main className="lg:pl-64 min-h-screen pb-20 lg:pb-0">
        <EmergencyBanner />
        <div className="container py-4 lg:py-6 page-transition">
          {children}
        </div>
      </main>

      {/* Audio Player - Fixed */}
      <AudioPlayer />
      
      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
};
