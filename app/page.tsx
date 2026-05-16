"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoginForm } from "@/components/login-form"
import { Eye, Zap, Users, BookOpen, TrendingUp, Shield, Sparkles, ArrowRight } from "lucide-react"

export default function Home() {
  const [showLogin, setShowLogin] = useState(false)

  if (showLogin) {
    return <LoginForm onBack={() => setShowLogin(false)} />
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-md shadow-sm sticky top-0 z-50 animate-fade-in-up">
        <div className="mx-auto max-w-7xl px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center animate-pulse-glow shadow-lg">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                APEX Track
              </h1>
              <p className="text-xs text-muted-foreground">Smart Learning Management</p>
            </div>
          </div>
          <Button
            onClick={() => setShowLogin(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            Login
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-block mb-6 px-4 py-2 bg-secondary/50 rounded-full border border-primary/30 backdrop-blur-sm">
            <span className="text-primary font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Next Generation Platform
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            Modern Attendance &
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift">
              {" "}
              Learning Management
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 text-pretty max-w-3xl mx-auto leading-relaxed">
            APEX Track delivers real-time attendance tracking, comprehensive study material management, and powerful
            insights for educational institutions worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setShowLogin(true)}
              size="lg"
              className="bg-primary hover:bg-primary/90 h-12 px-8 text-lg text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              Get Started
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-8 text-lg border-2 hover:bg-secondary/50 bg-transparent"
            >
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Animated Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {[
            {
              icon: Users,
              title: "Multi-Role System",
              desc: "Admin, Faculty, and Student roles with dedicated dashboards",
              delay: "0s",
              color: "from-primary",
            },
            {
              icon: TrendingUp,
              title: "Real-time Tracking",
              desc: "Instant attendance marking and performance reports",
              delay: "0.1s",
              color: "from-accent",
            },
            {
              icon: BookOpen,
              title: "Study Materials",
              desc: "Easy access to PDFs, videos, and learning resources",
              delay: "0.2s",
              color: "from-primary",
            },
            {
              icon: Eye,
              title: "Analytics Dashboard",
              desc: "Comprehensive insights with advanced metrics",
              delay: "0.3s",
              color: "from-accent",
            },
            {
              icon: Zap,
              title: "Fast & Responsive",
              desc: "Lightning-fast performance with modern architecture",
              delay: "0.4s",
              color: "from-primary",
            },
            {
              icon: Shield,
              title: "Secure & Reliable",
              desc: "Enterprise-grade security with encrypted data",
              delay: "0.5s",
              color: "from-accent",
            },
          ].map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card
                key={idx}
                className="border-border shadow-md hover:shadow-xl transition-all duration-300 hover:border-primary/50 hover:-translate-y-2 group backdrop-blur-sm bg-card/90 animate-fade-in-up"
                style={{ animationDelay: feature.delay }}
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${feature.color} to-accent/20 rounded-lg flex items-center justify-center group-hover:animate-pulse-glow transition-all`}
                  >
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Credentials Section with Animation */}
        <div
          className="mt-24 bg-gradient-to-br from-card to-secondary/30 rounded-2xl shadow-xl p-8 border border-primary/20 backdrop-blur-sm animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-6 h-6 text-accent animate-bounce-subtle" />
            <h3 className="text-3xl font-bold text-foreground">Demo Credentials</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { role: "Admin", user: "admin", pass: "admin123" },
              { role: "Faculty", user: "faculty1", pass: "faculty123" },
              { role: "Student", user: "student1", pass: "student123" },
            ].map((cred, idx) => (
              <div
                key={idx}
                className="space-y-3 p-4 rounded-xl bg-card/60 border border-border hover:border-primary/50 transition-all hover:bg-card/90 group"
              >
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cred.role} Login
                </h4>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Username</p>
                  <p className="text-sm font-mono bg-muted/50 px-3 py-2 rounded-lg text-foreground group-hover:bg-primary/10 transition-colors">
                    {cred.user}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Password</p>
                  <p className="text-sm font-mono bg-muted/50 px-3 py-2 rounded-lg text-foreground group-hover:bg-primary/10 transition-colors">
                    {cred.pass}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl p-12 border border-primary/30 backdrop-blur-sm">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Transform Your Institution?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of educational institutions already using APEX Track
          </p>
          <Button
            onClick={() => setShowLogin(true)}
            size="lg"
            className="bg-accent hover:bg-accent/90 h-12 px-10 text-lg text-accent-foreground shadow-lg hover:shadow-xl transition-all"
          >
            Start Free Trial
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-24">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">APEX Track</h4>
              <p className="text-sm text-muted-foreground">Modern learning management platform for institutions.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>APEX Track - Modern Attendance & Learning Management &copy; 2026</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
