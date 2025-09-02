
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useBusiness } from "@/hooks/useBusiness";
import { trackCTA } from "@/lib/analytics";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { name, phone, facebookUrl } = useBusiness();

  const handlePhoneClick = () => {
    trackCTA('phone', 'header');
    window.open(`tel:${phone}`, '_self');
  };

  const handleFacebookClick = () => {
    trackCTA('messenger', 'header');
    window.open(facebookUrl, '_blank');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#527e7f]/95 backdrop-blur-sm border-b border-[#527e7f] shadow-sm">
      <div className="container mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/assets/Logo.png" 
              alt={`${name} Logo`}
              className="h-16 w-auto brightness-0 invert"
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/services"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Services
            </Link>
            <Link 
              to="/pricing"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Pricing
            </Link>
            <Link 
              to="/reviews"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Reviews
            </Link>
            <Link 
              to="/gallery"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Gallery
            </Link>
            <Link 
              to="/contact"
              className="text-white hover:text-white/80 font-inter font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="outline"
              onClick={handlePhoneClick}
              className="flex items-center space-x-2 border-white text-[#527e7f] hover:bg-white hover:text-[#527e7f] rounded-lg"
            >
              <Phone className="w-4 h-4 text-[#527e7f]" />
              <span>Call {phone}</span>
            </Button>
            <Button 
              onClick={handleFacebookClick}
              className="bg-white hover:bg-white/90 text-[#527e7f] rounded-lg"
            >
              Message on Facebook
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-cleaning-border">
            <nav className="flex flex-col space-y-4 mt-4">
              <Link 
                to="/"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/services"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/pricing"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link 
                to="/reviews"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reviews
              </Link>
              <Link 
                to="/gallery"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link 
                to="/contact"
                className="text-white hover:text-white/80 font-inter font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
            <div className="flex flex-col space-y-2 mt-4">
              <Button 
                variant="outline"
                onClick={handlePhoneClick}
                className="flex items-center justify-center space-x-2 border-white text-[#527e7f] hover:bg-white hover:text-[#527e7f] rounded-lg"
              >
                <Phone className="w-4 h-4 text-[#527e7f]" />
                <span>Call {phone}</span>
              </Button>
              <Button 
                onClick={handleFacebookClick}
                className="bg-white hover:bg-white/90 text-[#527e7f] rounded-lg"
              >
                Message on Facebook
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
