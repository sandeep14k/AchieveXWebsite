import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { PurchaseModal } from "@/components/purchase/PurchaseModal";
import { LoginModal } from "@/components/auth/LoginModal";
import { SignupModal } from "@/components/auth/SignupModal";

export function Pricing() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const { currentUser } = useAuth();

  const plans = [
    {
      name: "Aspire Plan",
      target: "Perfect for Class 11 Students",
      price: "₹1499",
      period: "per 4 months",
      features: [
        "1:1 Mentorship Sessions",
        "Foundation Building Focus", 
        "Weekly Goal Setting",
        "Basic Test Analysis",
        "Mental Wellness Support",
        "Study Roadmap"
      ],
      isPopular: false,
      buttonText: "Get Started",
      buttonVariant: "default" as const
    },
    {
      name: "Conquer Plan",
      target: "For Class 12 & Droppers",
      price: "₹1999",
      period: "per 4 months",
      features: [
        "All Aspire Plan Features",
        "Advanced Test Analysis",
        "Performance Dashboard",
        "Weekly Group Sessions",
        "JoSAA Counselling",
        "Priority Support"
      ],
      isPopular: true,
      buttonText: "Get Started",
      buttonVariant: "secondary" as const
    }
  ];

  const handlePurchase = (plan: any) => {
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }

    const courseData = {
      name: plan.name,
      price: plan.price,
      features: plan.features,
      classLevel: plan.target.includes('11') ? 'Class 11' : 'Class 12 & Droppers'
    };

    setSelectedCourse(courseData);
    setShowPurchaseModal(true);
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Path to Success
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Flexible plans designed for different stages of your JEE preparation journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${plan.isPopular ? 'border-2 border-accent' : ''}`}>
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground px-4 py-2 shadow-lg" data-testid="badge-most-popular">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardContent className={`p-8 ${plan.isPopular ? 'mt-4' : ''}`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-card-foreground mb-2" data-testid={`text-plan-name-${plan.name.toLowerCase().replace(' ', '-')}`}>
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`text-plan-target-${plan.name.toLowerCase().replace(' ', '-')}`}>
                    {plan.target}
                  </p>
                  <div className="text-4xl font-bold text-primary mb-2" data-testid={`text-plan-price-${plan.name.toLowerCase().replace(' ', '-')}`}>
                    {plan.price}
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-plan-period-${plan.name.toLowerCase().replace(' ', '-')}`}>
                    {plan.period}
                  </p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-card-foreground">
                      <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span data-testid={`text-feature-${plan.name.toLowerCase().replace(' ', '-')}-${featureIndex}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={() => handlePurchase(plan)}
                  className={`w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all ${
                    plan.isPopular 
                      ? 'bg-accent hover:bg-accent/90 text-accent-foreground' 
                      : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  }`}
                  data-testid={`button-plan-${plan.name.toLowerCase().replace(' ', '-')}`}
                >
                  {currentUser ? plan.buttonText : 'Login to Purchase'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modals */}
      <PurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        course={selectedCourse}
      />
      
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
    </section>
  );
}
