'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Circle, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinTech Solutions',
  tagline:
    'Revolutionizing financial services with intelligent technology and seamless user experiences',
  description:
    'Empowering businesses and individuals with cutting-edge financial technology solutions.',

  // Contact Information
  email: 'contact@fintechsolutions.com',
  phone: '+1 (555) 123-4567',
  address: '123 Financial District, New York, NY 10004',

  // Navigation Links
  productLinks: [
    { label: 'Digital Banking', href: '/products/banking' },
    { label: 'Payment Solutions', href: '/products/payments' },
    { label: 'Investment Platform', href: '/products/investments' },
  ],

  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
  ],

  supportLinks: [
    { label: 'Help Center', href: '/support' },
    { label: 'API Documentation', href: '/docs' },
    { label: 'Security', href: '/security' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Compliance', href: '/compliance' },
  ],

  // Social Media
  linkedinUrl: 'https://linkedin.com/company/fintechsolutions',

  // Copyright
  copyrightText: '© 2024 FinTech Solutions. All rights reserved.',
  regulatoryText: 'Licensed and regulated by financial authorities. Member FDIC.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-6">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-primary">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>

              <p className="text-sm text-muted-foreground mb-6">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span data-editable="email">{config.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-6">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSocialClick(config.linkedinUrl)}
                  data-editable-href="linkedinUrl"
                  data-href={config.linkedinUrl}
                  className="p-2 hover:bg-accent hover:text-accent-foreground"
                  aria-label="Follow us on LinkedIn"
                >
                  <Circle className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-3">
                {config.productLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`productLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    >
                      <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                {config.supportLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`supportLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    >
                      <span data-editable={`supportLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom Section */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                <span data-editable="copyrightText">{config.copyrightText}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                <span data-editable="regulatoryText">{config.regulatoryText}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
