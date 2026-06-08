import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Zap, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { toast } from 'sonner';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast('Thanks for subscribing to our newsletter');
      setEmail('');
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground border-t mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span>SportVerse</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              Discover and explore niche sports that match your adventure level and interests.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sports" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  Explore Sports
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  Find Facilities
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                  Get Recommendations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-secondary-foreground/80">About Us</span>
              </li>
              <li>
                <span className="text-sm text-secondary-foreground/80">Contact</span>
              </li>
              <li>
                <span className="text-sm text-secondary-foreground/80">Privacy Policy</span>
              </li>
              <li>
                <span className="text-sm text-secondary-foreground/80">Terms of Service</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Get updates on new sports and features
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background text-foreground"
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/80">
            © 2026 SportVerse. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;