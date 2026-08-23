import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Calendar,
  Heart,
  Home,
  Droplets,
  Moon,
  Pill,
  Scale,
  Stethoscope,
  Utensils,
  Smile,
  Footprints,
  Phone,
  Sparkles,
  X,
  HeartPulse,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/patient" },
  { icon: HeartPulse, label: "Vitals", path: "/patient/vitals" },
  { icon: Activity, label: "Blood Sugar", path: "/patient/blood-sugar" },
  { icon: Heart, label: "Blood Pressure", path: "/patient/blood-pressure" },
  { icon: Moon, label: "Sleep Tracker", path: "/patient/sleep" },
  { icon: Scale, label: "Weight & BMI", path: "/patient/weight" },
  { icon: Droplets, label: "Water Intake", path: "/patient/water" },
  { icon: Utensils, label: "Diet & Calories", path: "/patient/diet" },
  { icon: Pill, label: "Medications", path: "/patient/medications" },
  { icon: Footprints, label: "Activity", path: "/patient/activity" },
  { icon: Smile, label: "Mood Journal", path: "/patient/mood" },
  { icon: Calendar, label: "Appointments", path: "/patient/appointments" },
  { icon: Stethoscope, label: "Find Doctors", path: "/patient/doctors" },
  { icon: Phone, label: "Emergency", path: "/patient/emergency" },
  { icon: Sparkles, label: "Wellness", path: "/patient/wellness" },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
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
              <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center">
                <HeartPulse className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">HealthHub</span>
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
                        ? "bg-primary text-primary-foreground shadow-soft"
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

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="p-4 rounded-xl bg-health-teal-light">
              <p className="text-sm font-medium text-foreground mb-1">Need Help?</p>
              <p className="text-xs text-muted-foreground mb-3">
                Contact our 24/7 support team
              </p>
              <Button variant="teal" size="sm" className="w-full">
                Get Support
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
