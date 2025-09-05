import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginModal } from "@/components/auth/LoginModal";
import { SignupModal } from "@/components/auth/SignupModal";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const { currentUser, logout, userProfile } = useAuth();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <nav className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold text-foreground">AchieveX</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-about"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-pricing"
            >
              Pricing
            </button>
          </div>
          
          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-user-menu">
                    <User className="h-4 w-4" />
                    <span>{userProfile?.name || currentUser.displayName || 'User'}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => scrollToSection('book-session')} data-testid="menu-book-session">
                    Book a Session
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600" onClick={logout} data-testid="menu-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setShowLoginModal(true)}
                  data-testid="button-login"
                >
                  Login
                </Button>
                <Button
                  onClick={() => setShowSignupModal(true)}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
                  data-testid="button-signup"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-mobile-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="block text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-mobile-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-mobile-about"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="block text-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-mobile-pricing"
            >
              Pricing
            </button>

            {currentUser ? (
              <>
                <button
                  onClick={() => scrollToSection('book-session')}
                  className="block text-foreground hover:text-primary transition-colors font-medium"
                  data-testid="nav-mobile-book-session"
                >
                  Book a Session
                </button>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">
                    {userProfile?.name || currentUser.displayName}
                  </span>
                  <Button variant="ghost" size="sm" onClick={logout} data-testid="button-mobile-logout">
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-2 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowLoginModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full"
                  data-testid="button-mobile-login"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    setShowSignupModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="button-mobile-signup"
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Auth Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToSignup={() => {
          setShowLoginModal(false);
          setShowSignupModal(true);
        }}
      />
      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        onSwitchToLogin={() => {
          setShowSignupModal(false);
          setShowLoginModal(true);
        }}
      />
    </header>
  );
}
