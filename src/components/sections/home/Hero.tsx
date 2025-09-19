'use client';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Play,
  Star,
  Users,
  Zap,
  Clock,
  Shield,
  Rocket,
  BarChart3,
  Globe,
  Smartphone,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/'); // Sign up for Acme Productivity
  };

  const handleSecondaryAction = () => {
    setIsModalOpen(true); // Open product demo video
  };

  const handleBadgeAction = () => {
    router.push('/'); // View AI automation features
  };
  // ACTION_PLACEHOLDER_END

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 left-20 size-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 size-96 bg-accent/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
            {/* Badge */}
            <div className="flex justify-center mb-8">
              <button
                onClick={handleBadgeAction}
                className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary hover:bg-primary/20 transition-colors cursor-pointer"
                data-action-type="badge-link"
              >
                <Zap className="size-4 mr-2" />
                New: AI-Powered Task Automation
                <ArrowRight className="ml-2 size-4" />
              </button>
            </div>

            {/* Main Content */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
                Supercharge Your Team's
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Productivity
                </span>
                in Minutes
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Streamline workflows, automate repetitive tasks, and boost team collaboration with
                Acme Productivity's intelligent workspace platform designed for growing businesses.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button
                  size="lg"
                  className="group text-base px-8"
                  onClick={handlePrimaryAction}
                  data-action-type="primary-cta"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="group text-base px-8"
                  onClick={handleSecondaryAction}
                  data-action-type="secondary-cta"
                >
                  <Play className="mr-2 size-5 transition-transform group-hover:scale-110" />
                  Watch Demo
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="size-8 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background" />
                    <div className="size-8 rounded-full bg-gradient-to-br from-accent to-accent/60 border-2 border-background" />
                    <div className="size-8 rounded-full bg-gradient-to-br from-secondary to-secondary/60 border-2 border-background" />
                  </div>
                  <span className="ml-2">
                    <Users className="inline size-4 mr-1" />
                    15,000+ teams trust us
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                  <span className="ml-2">4.8/5 customer rating</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Mockup */}
            <div className="mt-16 relative">
              <div className="relative mx-auto max-w-4xl">
                <div className="rounded-2xl border bg-card p-2 shadow-2xl">
                  <div className="rounded-xl bg-gradient-to-br from-muted/50 to-muted aspect-video flex items-center justify-center">
                    <div className="text-center">
                      <div className="size-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <BarChart3 className="size-8 text-primary" />
                      </div>
                      <p className="text-muted-foreground">Productivity Dashboard</p>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -left-4 size-8 bg-primary rounded-full animate-pulse" />
                <div className="absolute -bottom-4 -right-4 size-6 bg-accent rounded-full animate-pulse delay-1000" />
                <div className="absolute top-1/2 -right-8 size-4 bg-secondary rounded-full animate-pulse delay-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything Your Team Needs to Excel
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to eliminate bottlenecks and accelerate your business
              growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">AI Task Automation</h3>
              <p className="text-muted-foreground">
                Intelligent automation that learns your workflow patterns and eliminates repetitive
                tasks, saving 3+ hours daily per team member.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="size-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Real-Time Collaboration
              </h3>
              <p className="text-muted-foreground">
                Seamless team coordination with live document editing, instant messaging, and
                synchronized project timelines across all devices.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="size-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Deep insights into team performance, project bottlenecks, and productivity trends
                with customizable dashboards and reports.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="size-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Enterprise Security</h3>
              <p className="text-muted-foreground">
                Bank-grade encryption, SSO integration, and compliance with SOC 2, GDPR, and HIPAA
                standards to protect your sensitive data.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="size-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Global Workspace</h3>
              <p className="text-muted-foreground">
                Connect distributed teams across time zones with smart scheduling, multilingual
                support, and region-specific compliance features.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-card rounded-xl p-6 border hover:shadow-lg transition-shadow">
              <div className="size-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="size-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Mobile-First Design</h3>
              <p className="text-muted-foreground">
                Native mobile apps with offline capabilities, push notifications, and
                touch-optimized interfaces for productivity on the go.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">40%</div>
              <div className="text-muted-foreground">Faster Project Delivery</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">15,000+</div>
              <div className="text-muted-foreground">Active Teams</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Expert Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
