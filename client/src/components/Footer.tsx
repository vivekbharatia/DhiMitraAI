import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Linkedin, Twitter, Youtube, Mail } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing to our newsletter!');
  };

  const handleLinkClick = (link: string) => {
    console.log('Footer link clicked:', link);
  };

  const handleSocialClick = (platform: string) => {
    console.log('Social media clicked:', platform);
  };

  //todo: remove mock functionality
  const footerLinks = {
    services: [
      { name: 'Data, Analytic and Artificial Intelligence', href: '#' },
      { name: 'AI Solutions', href: '#' },
      { name: 'Digital Transformation', href: '#' },
      { name: 'Cloud Migration', href: '#' },
      { name: 'Process Automation', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Leadership Team', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'News & Events', href: '#' },
      { name: 'Contact', href: '#' }
    ],
    resources: [
      { name: 'Case Studies', href: '#' },
      { name: 'White Papers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Webinars', href: '#' },
      { name: 'Indian Market Reports', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Data Protection', href: '#' },
      { name: 'Cookie Policy', href: '#' }
    ]
  };

  return (
    <footer className="bg-background border-t">
      <div className="container px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand & Newsletter */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">DM</span>
                </div>
                <span className="font-bold text-xl text-foreground">DhiMitra.ai</span>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Empowering Indian businesses with cutting-edge data, AI, and digital transformation 
                solutions. Your trusted partner in navigating the digital future.
              </p>
              
              {/* Newsletter */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Stay Updated</h4>
                <form onSubmit={handleNewsletterSubmit} className="flex space-x-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                    data-testid="input-newsletter"
                  />
                  <Button type="submit" size="icon" data-testid="button-newsletter">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Services</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(link.name)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-left"
                      data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(link.name)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-left"
                      data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Resources */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(link.name)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-left"
                      data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(link.name)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-left"
                      data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-muted-foreground text-sm">
              © 2024 DhiMitra.ai. All rights reserved. | Made in India 🇮🇳
            </div>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick('LinkedIn')}
                data-testid="social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick('Twitter')}
                data-testid="social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick('YouTube')}
                data-testid="social-youtube"
              >
                <Youtube className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSocialClick('Email')}
                data-testid="social-email"
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;