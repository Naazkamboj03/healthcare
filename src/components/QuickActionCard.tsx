import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "accent" | "emergency";
  onClick?: () => void;
}

const variantStyles = {
  default: {
    card: "bg-card hover:bg-secondary/50",
    icon: "bg-secondary text-foreground",
  },
  primary: {
    card: "bg-health-teal-light hover:bg-health-teal/20",
    icon: "bg-health-teal text-primary-foreground",
  },
  accent: {
    card: "bg-health-coral-light hover:bg-health-coral/20",
    icon: "bg-health-coral text-primary-foreground",
  },
  emergency: {
    card: "bg-destructive/10 hover:bg-destructive/20 border-destructive/30",
    icon: "bg-destructive text-destructive-foreground animate-pulse",
  },
};

export function QuickActionCard({
  title,
  description,
  icon: Icon,
  variant = "default",
  onClick,
}: QuickActionCardProps) {
  const styles = variantStyles[variant];

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-300 hover:shadow-medium hover:-translate-y-0.5",
        styles.card
      )}
      onClick={onClick}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className={cn("p-3 rounded-xl shrink-0", styles.icon)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold text-foreground truncate">{title}</h4>
          <p className="text-sm text-muted-foreground truncate">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
