'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'FinTech Pro',
  homeLabel: 'Home',
  homeHref: '#hero',
  aboutLabel: 'About',
  aboutHref: '#about',
  servicesLabel: 'Services',
  servicesHref: '#services',
  contactLabel: 'Contact',
  contactHref: '#contact',
  ctaText: 'Get Started',
  ctaHref: '/signup',
  mobileMenuLabel: 'Open menu',
  closeMenuLabel: 'Close menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const navItems = [
    { label: config.homeLabel, href: config.homeHref, key: 'home' },
    { label: config.aboutLabel, href: config.aboutHref, key: 'about' },
    { label: config.servicesLabel, href: config.servicesHref, key: 'services' },
    { label: config.contactLabel, href: config.contactHref, key: 'contact' },
  ];

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50"
    >
      <nav
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavClick(config.homeHref)}
              className="text-xl font-bold text-primary hover:text-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              data-editable-href="homeHref"
              data-href={config.homeHref}
            >
              <span data-editable="brandName">{config.brandName}</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.href)}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md"
                  data-editable-href={`${item.key}Href`}
                  data-href={item.href}
                >
                  <span data-editable={`${item.key}Label`}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              onClick={() => handleNavClick(config.ctaHref)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:text-primary hover:bg-accent"
                  aria-label={config.mobileMenuLabel}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground w-80">
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={() => handleNavClick(config.homeHref)}
                    className="text-xl font-bold text-primary hover:text-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    data-editable-href="homeHref"
                    data-href={config.homeHref}
                  >
                    <span data-editable="brandName">{config.brandName}</span>
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <div className="flex flex-col space-y-4">
                  {navItems.map(item => (
                    <button
                      key={item.key}
                      onClick={() => handleNavClick(item.href)}
                      className="text-left text-card-foreground hover:text-primary px-4 py-3 text-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md hover:bg-accent"
                      data-editable-href={`${item.key}Href`}
                      data-href={item.href}
                    >
                      <span data-editable={`${item.key}Label`}>{item.label}</span>
                    </button>
                  ))}

                  {/* Mobile CTA */}
                  <div className="pt-4 border-t border-border">
                    <Button
                      onClick={() => handleNavClick(config.ctaHref)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
