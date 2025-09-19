'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Clock,
  Users,
  BarChart3,
  Zap,
  Shield,
  Smartphone,
  Calendar,
  MessageSquare,
  Target,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Clock,
      title: 'Smart Time Tracking',
      description:
        'Automatically track time across projects with AI-powered categorization and detailed reporting.',
      badge: 'Automation',
    },
    {
      icon: Users,
      title: 'Team Collaboration Hub',
      description:
        'Centralized workspace where teams can coordinate tasks, share files, and communicate seamlessly.',
      badge: 'Collaboration',
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description:
        'Real-time insights into team productivity with customizable dashboards and KPI tracking.',
      badge: 'Analytics',
    },
    {
      icon: Calendar,
      title: 'Intelligent Scheduling',
      description:
        'AI-powered calendar management that optimizes meeting times and prevents scheduling conflicts.',
      badge: 'Planning',
    },
    {
      icon: MessageSquare,
      title: 'Unified Communications',
      description:
        'Integrate all your communication channels - email, chat, video calls - in one platform.',
      badge: 'Communication',
    },
    {
      icon: Target,
      title: 'Goal Management',
      description:
        'Set, track, and achieve business objectives with milestone tracking and progress visualization.',
      badge: 'Strategy',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description:
        'Eliminate repetitive tasks with custom automation rules and trigger-based actions.',
      badge: 'Efficiency',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description:
        'SOC 2 compliant with end-to-end encryption, SSO integration, and advanced access controls.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Mobile Productivity',
      description:
        'Full-featured mobile apps that keep your team productive whether in office or remote.',
      badge: 'Mobility',
    },
  ];

  const handleStartTrial = () => {
    window.location.href = '/signup';
  };

  const handleViewDemo = () => {
    window.location.href = '/demo';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything Your Team Needs to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Work Smarter Together
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive productivity tools designed specifically for growing businesses that need
            to scale operations without losing efficiency.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to transform how your team works?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartTrial}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Start 14-Day Trial
            </button>
            <button
              onClick={handleViewDemo}
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Watch Live Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
