import { Button } from "@/components/ui/button";
import { Star, Users, Rocket } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('book-session');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="gradient-bg py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Your Personalized Path to{" "}
              <span className="text-accent">IIT Glory</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              India's first holistic mentorship platform combining 1:1 guidance from IITians, 
              smart analytics, and mental well-being support.
            </p>
            
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-2xl animate-pulse"
              data-testid="button-hero-demo"
            >
              <Rocket className="mr-2 h-5 w-5" />
              Book a FREE Demo Session
            </Button>
            
            <div className="mt-6 flex items-center justify-center lg:justify-start space-x-4 text-primary-foreground/80">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                <span className="font-medium">IIT Mentors</span>
              </div>
              <div className="w-1 h-1 bg-primary-foreground/40 rounded-full"></div>
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
                <span className="font-medium">Expert Guidance</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Focused student studying with determination" 
                className="rounded-2xl shadow-2xl w-full max-w-md h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-4 rounded-xl shadow-xl">
                <div className="text-2xl font-bold" data-testid="text-expert-guidance">Expert</div>
                <div className="text-sm">Guidance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
