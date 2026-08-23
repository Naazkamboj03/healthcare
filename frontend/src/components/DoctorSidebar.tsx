import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Home,
  Users,
  Bed,
  Ambulance,
  MessageSquare,
  ClipboardList,
  Video,
  Settings,
  X,
  Stethoscope,
  Brain,
  Clock,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface DoctorSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/doctor" },
  { icon: Users, label: "Patients", path: "/doctor/patients" },
  { icon: Calendar, label: "Appointments", path: "/doctor/appointments" },
  { icon: ClipboardList, label: "Prescriptions", path: "/doctor/prescriptions" },
  { icon: Video, label: "Consultations", path: "/doctor/consultations" },
  { icon: MessageSquare, label: "Messages", path: "/doctor/messages" },
  { icon: Bed, label: "Bed Availability", path: "/doctor/beds" },
  { icon: Ambulance, label: "Emergency", path: "/doctor/emergency" },
  { icon: Clock, label: "Schedule", path: "/doctor/schedule" },
  { icon: Brain, label: "AI Assistant", path: "/doctor/ai-assistant" },
  { icon: Settings, label: "Settings", path: "/doctor/settings" },
];

export function DoctorSidebar({ isOpen, onClose }: DoctorSidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-50 transition-transform duration-300 ease-in-out",
          "md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-health-purple flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">MedPortal</span>
            </Link>
            <Button
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Status Badge */}
          <div className="px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-success rounded-full animate-pulse" />
              <span className="text-sm font-medium text-success">Available</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-health-purple text-primary-foreground shadow-soft"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Emergency Section */}
          <div className="p-4 border-t border-border">
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <p className="text-sm font-medium text-destructive mb-1">Emergency Alert</p>
              <p className="text-xs text-muted-foreground mb-3">
                2 critical patients need attention
              </p>
              <Button variant="destructive" size="sm" className="w-full">
                View Alerts
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
