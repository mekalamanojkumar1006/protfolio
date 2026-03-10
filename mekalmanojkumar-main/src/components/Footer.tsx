import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="font-display text-2xl font-bold gradient-text inline-block mb-4">
              MK<span className="text-secondary">.</span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              AI & Machine Learning Developer focused on creating innovative solutions 
              with real-world impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-muted-foreground hover:text-primary text-sm text-left transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h4 className="font-display font-semibold mb-4">Stay Connected</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Follow me on social media for updates and insights.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com/in/manoj-kumar-mekala"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/mekamanojkumar1006"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:mekalamanojkumar6@gmail.com"
                className="p-2.5 rounded-lg bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Mekala Manoj Kumar. Made with <Heart className="w-4 h-4 text-secondary" /> All Rights Reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Designed & Developed with passion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
