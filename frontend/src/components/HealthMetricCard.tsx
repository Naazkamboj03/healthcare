import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface HealthMetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  variant?: "teal" | "coral" | "emerald" | "purple" | "blue";
  subtitle?: string;
  onClick?: () => void;
}

const variantStyles = {
  teal: {
    bg: "bg-health-teal-light",
    icon: "bg-health-teal text-primary-foreground",
    border: "border-health-teal/20",
    text: "text-health-teal",
  },
  coral: {
    bg: "bg-health-coral-light",
    icon: "bg-health-coral text-primary-foreground",
    border: "border-health-coral/20",
    text: "text-health-coral",
  },
  emerald: {
    bg: "bg-health-emerald-light",
    icon: "bg-health-emerald text-primary-foreground",
    border: "border-health-emerald/20",
    text: "text-health-emerald",
  },
  purple: {
    bg: "bg-health-purple-light",
    icon: "bg-health-purple text-primary-foreground",
    border: "border-health-purple/20",
    text: "text-health-purple",
  },
  blue: {
    bg: "bg-health-blue-light",
    icon: "bg-health-blue text-primary-foreground",
    border: "border-health-blue/20",
    text: "text-health-blue",
  },
};

export function HealthMetricCard({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendValue,
  variant = "teal",
  subtitle,
  onClick,
}: HealthMetricCardProps) {
  const styles = variantStyles[variant];

  return (
    <Card
      className={cn(
        "overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-large hover:-translate-y-1",
        styles.bg,
        styles.border,
        "border"
      )}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold text-foreground">{value}</span>
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
            {trend && trendValue && (
              <div className="flex items-center gap-1 mt-2">
                <span
                  className={cn(
                    "text-xs font-medium",
                    trend === "up" && "text-success",
                    trend === "down" && "text-destructive",
                    trend === "stable" && "text-muted-foreground"
                  )}
                >
                  {trend === "up" && "↑"}
                  {trend === "down" && "↓"}
                  {trend === "stable" && "→"}
                  {" "}{trendValue}
                </span>
              </div>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", styles.icon)}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
