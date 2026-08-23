import { useState } from "react";
import { DoctorSidebar } from "@/components/DoctorSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Calendar,
  Bed,
  Ambulance,
  Clock,
  Video,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  User,
  Phone,
  FileText,
} from "lucide-react";

const stats = [
  {
    title: "Total Patients",
    value: "1,248",
    change: "+12%",
    icon: Users,
    color: "teal",
  },
  {
    title: "Today's Appointments",
    value: "18",
    change: "4 pending",
    icon: Calendar,
    color: "purple",
  },
  {
    title: "Available Beds",
    value: "24/50",
    change: "ICU: 3/10",
    icon: Bed,
    color: "emerald",
  },
  {
    title: "Emergency Cases",
    value: "3",
    change: "2 critical",
    icon: Ambulance,
    color: "coral",
  },
];

const upcomingAppointments = [
  {
    id: 1,
    patient: "Sarah Williams",
    time: "9:00 AM",
    type: "Follow-up",
    status: "confirmed",
    avatar: "SW",
  },
  {
    id: 2,
    patient: "Michael Chen",
    time: "10:30 AM",
    type: "New Patient",
    status: "confirmed",
    avatar: "MC",
  },
  {
    id: 3,
    patient: "Emily Davis",
    time: "11:45 AM",
    type: "Video Call",
    status: "pending",
    avatar: "ED",
  },
  {
    id: 4,
    patient: "James Wilson",
    time: "2:00 PM",
    type: "Check-up",
    status: "confirmed",
    avatar: "JW",
  },
];

const recentPatients = [
  {
    id: 1,
    name: "Robert Johnson",
    condition: "Hypertension",
    lastVisit: "Dec 15, 2024",
    status: "stable",
    avatar: "RJ",
  },
  {
    id: 2,
    name: "Lisa Anderson",
    condition: "Diabetes Type 2",
    lastVisit: "Dec 14, 2024",
    status: "monitoring",
    avatar: "LA",
  },
  {
    id: 3,
    name: "David Martinez",
    condition: "Post-Surgery",
    lastVisit: "Dec 13, 2024",
    status: "critical",
    avatar: "DM",
  },
];

const emergencyAlerts = [
  {
    id: 1,
    patient: "John Smith",
    issue: "Severe chest pain",
    time: "5 min ago",
    priority: "high",
  },
  {
    id: 2,
    patient: "Anna Brown",
    issue: "Blood sugar spike",
    time: "15 min ago",
    priority: "medium",
  },
];

const colorMap = {
  teal: {
    bg: "bg-health-teal-light",
    icon: "bg-health-teal text-primary-foreground",
    text: "text-health-teal",
  },
  purple: {
    bg: "bg-health-purple-light",
    icon: "bg-health-purple text-primary-foreground",
    text: "text-health-purple",
  },
  emerald: {
    bg: "bg-health-emerald-light",
    icon: "bg-health-emerald text-primary-foreground",
    text: "text-health-emerald",
  },
  coral: {
    bg: "bg-health-coral-light",
    icon: "bg-health-coral text-primary-foreground",
    text: "text-health-coral",
  },
};

export default function DoctorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <DoctorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="md:ml-64">
        <DashboardHeader
          title="Doctor Dashboard"
          subtitle="Good morning, Dr. Smith!"
          userName="Dr. John Smith"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-4 md:p-6 space-y-6">
          {/* Emergency Alert */}
          {emergencyAlerts.length > 0 && (
            <Card className="bg-destructive/10 border-destructive/30 animate-fade-in">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-destructive flex items-center justify-center animate-pulse">
                    <AlertTriangle className="h-5 w-5 text-destructive-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-destructive">Emergency Alerts</h3>
                    <p className="text-sm text-muted-foreground">
                      {emergencyAlerts.length} patients need immediate attention
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {emergencyAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-center justify-between p-3 bg-background rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant={alert.priority === "high" ? "destructive" : "secondary"}>
                          {alert.priority}
                        </Badge>
                        <div>
                          <p className="font-medium text-foreground">{alert.patient}</p>
                          <p className="text-sm text-muted-foreground">{alert.issue}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{alert.time}</span>
                        <Button variant="destructive" size="sm">
                          Respond
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const colors = colorMap[stat.color as keyof typeof colorMap];
              return (
                <Card
                  key={stat.title}
                  className={`${colors.bg} border-0 animate-slide-up`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          {stat.title}
                        </p>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                        <p className={`text-sm mt-1 ${colors.text}`}>{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-xl ${colors.icon}`}>
                        <stat.icon className="h-5 w-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Appointments */}
            <section className="lg:col-span-2">
              <Card variant="elevated">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg">Today's Appointments</CardTitle>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-health-purple flex items-center justify-center text-primary-foreground font-medium">
                            {apt.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{apt.patient}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">{apt.type}</span>
                              {apt.type === "Video Call" && (
                                <Video className="h-3 w-3 text-health-purple" />
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm font-medium text-foreground">{apt.time}</p>
                            <Badge
                              variant={apt.status === "confirmed" ? "default" : "secondary"}
                              className={apt.status === "confirmed" ? "bg-success" : ""}
                            >
                              {apt.status}
                            </Badge>
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon-sm">
                              <Phone className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon-sm">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Quick Actions */}
            <section>
              <Card variant="elevated">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="hero" className="w-full justify-start">
                    <Video className="h-4 w-4 mr-2" />
                    Start Video Consultation
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Write Prescription
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <Bed className="h-4 w-4 mr-2" />
                    Check Bed Status
                  </Button>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Recent Patients */}
          <section>
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">Recent Patients</CardTitle>
                <Button variant="ghost" size="sm">
                  View All Patients
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recentPatients.map((patient) => (
                    <Card
                      key={patient.id}
                      variant="interactive"
                      className="bg-secondary/30"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="h-12 w-12 rounded-full bg-health-teal flex items-center justify-center text-primary-foreground font-medium text-lg">
                            {patient.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {patient.name}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">
                              {patient.condition}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge
                                variant="secondary"
                                className={
                                  patient.status === "critical"
                                    ? "bg-destructive/20 text-destructive"
                                    : patient.status === "monitoring"
                                    ? "bg-warning/20 text-warning"
                                    : "bg-success/20 text-success"
                                }
                              >
                                {patient.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {patient.lastVisit}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Hospital Resources */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Hospital Resources
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card variant="teal">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Bed className="h-5 w-5 text-health-teal" />
                    <span className="font-medium text-foreground">General Ward</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">18</span>
                    <span className="text-sm text-muted-foreground">/ 30 beds</span>
                  </div>
                  <div className="h-2 bg-health-teal/20 rounded-full overflow-hidden mt-2">
                    <div className="h-full w-[60%] bg-health-teal rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card variant="purple">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Bed className="h-5 w-5 text-health-purple" />
                    <span className="font-medium text-foreground">ICU</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">7</span>
                    <span className="text-sm text-muted-foreground">/ 10 beds</span>
                  </div>
                  <div className="h-2 bg-health-purple/20 rounded-full overflow-hidden mt-2">
                    <div className="h-full w-[70%] bg-health-purple rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card variant="emerald">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Ambulance className="h-5 w-5 text-health-emerald" />
                    <span className="font-medium text-foreground">Ambulances</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">4</span>
                    <span className="text-sm text-muted-foreground">/ 6 available</span>
                  </div>
                  <div className="h-2 bg-health-emerald/20 rounded-full overflow-hidden mt-2">
                    <div className="h-full w-[67%] bg-health-emerald rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card variant="coral">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="h-5 w-5 text-health-coral" />
                    <span className="font-medium text-foreground">Staff On Duty</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">42</span>
                    <span className="text-sm text-muted-foreground">members</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-sm text-success">All stations covered</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
