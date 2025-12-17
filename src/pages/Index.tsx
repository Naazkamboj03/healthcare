import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  HeartPulse,
  Stethoscope,
  Shield,
  Activity,
  Calendar,
  Bell,
  Phone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Activity,
    title: "Health Tracking",
    description: "Monitor vitals, sleep, weight, and daily activities",
  },
  {
    icon: Calendar,
    title: "Appointments",
    description: "Book and manage doctor appointments easily",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Never miss medications or check-ups",
  },
  {
    icon: Phone,
    title: "Emergency SOS",
    description: "One-tap emergency assistance when needed",
  },
  {
    icon: Shield,
    title: "Secure Records",
    description: "Your health data is encrypted and safe",
  },
  {
    icon: Sparkles,
    title: "Wellness Tips",
    description: "Personalized health and wellness guidance",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
              <HeartPulse className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">HealthHub</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/patient">Login</Link>
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/patient">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-health-teal-light text-health-teal text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              Your Complete Health Companion
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Take Control of Your
              <span className="text-primary"> Health Journey</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Track your vitals, manage appointments, get medication reminders, and access emergency support — all in one secure platform.
            </p>
            
            {/* Role Selection Cards */}
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Card variant="interactive" className="group">
                <Link to="/patient">
                  <CardHeader className="text-center pb-2">
                    <div className="mx-auto h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-medium mb-4 group-hover:shadow-glow transition-all duration-300">
                      <HeartPulse className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">I'm a Patient</CardTitle>
                    <CardDescription>
                      Track health, book appointments, get reminders
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button variant="hero" className="w-full group-hover:scale-[1.02] transition-transform">
                      Patient Dashboard
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>

              <Card variant="interactive" className="group">
                <Link to="/doctor">
                  <CardHeader className="text-center pb-2">
                    <div className="mx-auto h-16 w-16 rounded-2xl bg-health-purple flex items-center justify-center shadow-medium mb-4 group-hover:shadow-glow transition-all duration-300">
                      <Stethoscope className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">I'm a Doctor</CardTitle>
                    <CardDescription>
                      Manage patients, prescriptions, consultations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button className="w-full bg-health-purple hover:bg-health-purple/90 text-primary-foreground group-hover:scale-[1.02] transition-transform">
                      Doctor Dashboard
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Better Health
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to help you monitor, manage, and improve your health every day.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                variant="elevated"
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-xl bg-health-teal-light flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-health-teal" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Why Choose HealthHub?
                </h2>
                <div className="space-y-4">
                  {[
                    "Track all your vital signs in one place",
                    "Get timely medication and appointment reminders",
                    "Access emergency services with one tap",
                    "Connect with doctors via video consultation",
                    "Secure and private health data storage",
                    "Personalized wellness recommendations",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl gradient-primary shadow-glow flex items-center justify-center">
                  <HeartPulse className="h-32 w-32 text-primary-foreground animate-float" />
                </div>
                <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-health-coral shadow-medium flex items-center justify-center">
                  <Activity className="h-10 w-10 text-primary-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto gradient-primary border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Start Your Health Journey Today
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                Join thousands of users who have taken control of their health with HealthHub.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="glass" size="lg" asChild>
                  <Link to="/patient">
                    Get Started Free
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">HealthHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 HealthHub. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
