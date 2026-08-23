import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { HealthMetricCard } from "@/components/HealthMetricCard";
import { QuickActionCard } from "@/components/QuickActionCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Heart,
  Thermometer,
  Droplets,
  Moon,
  Scale,
  Pill,
  Calendar,
  Phone,
  Sparkles,
  TrendingUp,
  Clock,
  AlertTriangle,
} from "lucide-react";

const healthMetrics = [
  {
    title: "Blood Pressure",
    value: "120/80",
    unit: "mmHg",
    icon: Heart,
    trend: "stable" as const,
    trendValue: "Normal range",
    variant: "coral" as const,
    subtitle: "Last checked: 2h ago",
  },
  {
    title: "Blood Sugar",
    value: "95",
    unit: "mg/dL",
    icon: Activity,
    trend: "down" as const,
    trendValue: "5% from yesterday",
    variant: "teal" as const,
    subtitle: "Fasting glucose",
  },
  {
    title: "Heart Rate",
    value: "72",
    unit: "bpm",
    icon: Heart,
    trend: "stable" as const,
    trendValue: "Resting rate",
    variant: "emerald" as const,
    subtitle: "Average today",
  },
  {
    title: "SpO₂ Level",
    value: "98",
    unit: "%",
    icon: Droplets,
    trend: "up" as const,
    trendValue: "1% from morning",
    variant: "blue" as const,
    subtitle: "Oxygen saturation",
  },
  {
    title: "Sleep Score",
    value: "7.5",
    unit: "hrs",
    icon: Moon,
    trend: "up" as const,
    trendValue: "30min more than avg",
    variant: "purple" as const,
    subtitle: "Quality: Good",
  },
  {
    title: "Weight",
    value: "68.5",
    unit: "kg",
    icon: Scale,
    trend: "down" as const,
    trendValue: "0.5kg this week",
    variant: "teal" as const,
    subtitle: "BMI: 22.4",
  },
];

const quickActions = [
  {
    title: "Log Vitals",
    description: "Record today's health readings",
    icon: Activity,
    variant: "primary" as const,
  },
  {
    title: "Set Medication Reminder",
    description: "Never miss your medicines",
    icon: Pill,
    variant: "default" as const,
  },
  {
    title: "Book Appointment",
    description: "Schedule a doctor visit",
    icon: Calendar,
    variant: "default" as const,
  },
  {
    title: "Emergency SOS",
    description: "Get immediate help",
    icon: Phone,
    variant: "emergency" as const,
  },
];

const upcomingItems = [
  {
    title: "Dr. Sarah Johnson",
    subtitle: "Cardiology Checkup",
    time: "Today, 3:00 PM",
    icon: Calendar,
  },
  {
    title: "Metformin 500mg",
    subtitle: "Take with food",
    time: "6:00 PM",
    icon: Pill,
  },
  {
    title: "Blood Sugar Test",
    subtitle: "Fasting required",
    time: "Tomorrow, 8:00 AM",
    icon: Activity,
  },
];

export default function PatientDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="md:ml-64">
        <DashboardHeader
          title="Dashboard"
          subtitle="Welcome back! Here's your health overview"
          userName="John Doe"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-4 md:p-6 space-y-6">
          {/* Emergency Alert Banner */}
          <Card className="bg-health-coral-light border-health-coral/30 animate-fade-in">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-health-coral flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Blood Pressure Alert</p>
                <p className="text-sm text-muted-foreground">
                  Your morning reading was slightly elevated. Consider checking again.
                </p>
              </div>
              <Button variant="coral" size="sm">
                Log Now
              </Button>
            </CardContent>
          </Card>

          {/* Health Metrics Grid */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Health Metrics</h2>
              <Button variant="ghost" size="sm">
                View All
                <TrendingUp className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {healthMetrics.map((metric, index) => (
                <div
                  key={metric.title}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <HealthMetricCard {...metric} />
                </div>
              ))}
            </div>
          </section>

          {/* Quick Actions & Upcoming */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <section className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <div
                    key={action.title}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <QuickActionCard {...action} />
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming</h2>
              <Card variant="elevated">
                <CardContent className="p-4 space-y-4">
                  {upcomingItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                      <div className="h-10 w-10 rounded-lg bg-health-teal-light flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-health-teal" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{item.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{item.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                        <Clock className="h-3 w-3" />
                        {item.time}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Wellness Tips */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Daily Wellness</h2>
              <Button variant="ghost" size="sm">
                More Tips
                <Sparkles className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card variant="teal" className="animate-slide-up">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Droplets className="h-5 w-5 text-health-teal" />
                    <span className="font-medium text-foreground">Hydration Goal</span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-foreground">5/8</span>
                    <span className="text-sm text-muted-foreground">glasses</span>
                  </div>
                  <div className="h-2 bg-health-teal/20 rounded-full overflow-hidden">
                    <div className="h-full w-[62.5%] bg-health-teal rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card variant="emerald" className="animate-slide-up" style={{ animationDelay: "0.05s" }}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Activity className="h-5 w-5 text-health-emerald" />
                    <span className="font-medium text-foreground">Steps Today</span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-foreground">6,842</span>
                    <span className="text-sm text-muted-foreground">/ 10,000</span>
                  </div>
                  <div className="h-2 bg-health-emerald/20 rounded-full overflow-hidden">
                    <div className="h-full w-[68%] bg-health-emerald rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card variant="purple" className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="h-5 w-5 text-health-purple" />
                    <span className="font-medium text-foreground">Tip of the Day</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Take a 5-minute break every hour to stretch and rest your eyes. It improves focus and reduces fatigue.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
