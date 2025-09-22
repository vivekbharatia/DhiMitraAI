import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Mobile menu toggled:', !isMenuOpen);
  };

  const handleNavClick = (section: string) => {
    console.log('Navigation clicked:', section);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">DM</span>
          </div>
          <span className="font-bold text-xl text-foreground">DhiMitra.ai</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => handleNavClick('services')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-services"
          >
            Services
          </button>
          <button 
            onClick={() => handleNavClick('case-studies')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-case-studies"
          >
            Case Studies
          </button>
          <button 
            onClick={() => handleNavClick('about')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-about"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick('insights')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-insights"
          >
            Insights
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Button 
            onClick={() => handleNavClick('contact')}
            className="hidden md:inline-flex"
            data-testid="button-contact"
          >
            Contact Us
          </Button>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col space-y-4 p-6">
            <button 
              onClick={() => handleNavClick('services')}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavClick('case-studies')}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-nav-case-studies"
            >
              Case Studies
            </button>
            <button 
              onClick={() => handleNavClick('about')}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-nav-about"
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick('insights')}
              className="text-left text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-nav-insights"
            >
              Insights
            </button>
            <Button 
              onClick={() => handleNavClick('contact')}
              className="w-full justify-start"
              data-testid="mobile-button-contact"
            >
              Contact Us
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;