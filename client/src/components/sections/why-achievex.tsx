import { Card, CardContent } from "@/components/ui/card";
import { Brain, GraduationCap, TrendingUp, Heart } from "lucide-react";

export function WhyAchieveX() {
  const differentiators = [
    {
      icon: Brain,
      title: "Beyond Academics",
      description: "Holistic approach focusing on mental well-being, time management, and personal growth alongside studies.",
      color: "text-primary"
    },
    {
      icon: GraduationCap,
      title: "IIT Mentors",
      description: "Learn directly from IIT toppers who understand your journey and have walked the path to success.",
      color: "text-accent"
    },
    {
      icon: TrendingUp,
      title: "Smart Analytics",
      description: "IITian-led test analysis and personalized study plans that adapt to your strengths and weaknesses.",
      color: "text-emerald-600"
    },
    {
      icon: Heart,
      title: "Mental Wellness",
      description: "Dedicated counseling support and stress management techniques to keep you motivated and focused.",
      color: "text-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose AchieveX?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're not just another coaching platform. We're your complete success ecosystem.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentiators.map((diff, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6 mx-auto">
                  <diff.icon className={`h-8 w-8 ${diff.color}`} />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3" data-testid={`title-${diff.title.toLowerCase().replace(' ', '-')}`}>
                  {diff.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`description-${diff.title.toLowerCase().replace(' ', '-')}`}>
                  {diff.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
