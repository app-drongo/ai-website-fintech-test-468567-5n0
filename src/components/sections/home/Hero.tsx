'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, BarChart3, Zap, Headphones, Circle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Generation Technology',
  subheadline:
    'Empowering businesses and investors with cutting-edge fintech solutions that deliver security, efficiency, and unprecedented growth opportunities.',
  description:
    'Join thousands of forward-thinking companies who trust our platform to streamline their financial operations, reduce costs, and accelerate their digital transformation journey.',
  primaryCtaText: 'Start Your Journey',
  primaryCtaHref: '/get-started',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: [
    { icon: 'Shield', text: 'Enterprise-grade security' },
    { icon: 'BarChart3', text: 'Real-time analytics' },
    { icon: 'Zap', text: 'Seamless integrations' },
    { icon: 'Headphones', text: '24/7 support' },
  ],
  trustBadge: 'Trusted by 10,000+ companies worldwide',
  linkedinHref: 'https://linkedin.com/company/fintech',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleLinkedInClick = () => {
    if (typeof window !== 'undefined') {
      window.open(config.linkedinHref, '_blank', 'noopener,noreferrer');
    }
  };

  const getFeatureIcon = (iconName: string) => {
    const icons = {
      Shield: Shield,
      BarChart3: BarChart3,
      Zap: Zap,
      Headphones: Headphones,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-5 w-5" />;
  };

  return (
    <section id="hero" className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Trust Badge */}
            <div
              className={`mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Badge
                variant="secondary"
                className="bg-muted text-muted-foreground px-4 py-2 text-sm font-medium"
              >
                <span data-editable="trustBadge">{config.trustBadge}</span>
              </Badge>
            </div>

            {/* Headline */}
            <div
              className={`mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                <span data-editable="headline">{config.headline}</span>
              </h1>
            </div>

            {/* Subheadline */}
            <div
              className={`mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>
            </div>

            {/* Description */}
            <div
              className={`mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`mb-16 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold group transition-all duration-200"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>

            {/* Features Grid */}
            <div
              className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {config.features.map((feature, idx) => (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors duration-200"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="mb-4 flex justify-center text-primary">
                        {getFeatureIcon(feature.icon)}
                      </div>
                      <p className="text-sm font-medium">
                        <span data-editable={`features[${idx}].text`}>{feature.text}</span>
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-8 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLinkedInClick}
              data-editable-href="linkedinHref"
              data-href={config.linkedinHref}
              className="text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Visit our LinkedIn page"
            >
              <Circle className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </footer>
    </section>
  );
}
