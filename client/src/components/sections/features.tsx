import { Card, CardContent } from "@/components/ui/card";
import { 
  UserCheck, 
  Target, 
  Route, 
  BarChart3, 
  Heart, 
  PieChart, 
  Users, 
  GraduationCap 
} from "lucide-react";

export function Features() {
  const features = [
    {
      icon: UserCheck,
      title: "1:1 Mentorship",
      description: "Personal guidance sessions with IIT mentors tailored to your learning style.",
      color: "text-primary"
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Daily and weekly goal setting with progress tracking and milestone celebrations.",
      color: "text-accent"
    },
    {
      icon: Route,
      title: "Custom Roadmaps",
      description: "Personalized syllabus roadmaps based on your current level and target goals.",
      color: "text-emerald-600"
    },
    {
      icon: BarChart3,
      title: "Smart Analysis",
      description: "IITian-led test analysis with detailed insights and improvement suggestions.",
      color: "text-blue-600"
    },
    {
      icon: Heart,
      title: "Mental Wellness",
      description: "Professional counseling and stress management support throughout your journey.",
      color: "text-purple-600"
    },
    {
      icon: PieChart,
      title: "Performance Dashboard",
      description: "Comprehensive performance tracking with visual insights and progress reports.",
      color: "text-orange-600"
    },
    {
      icon: Users,
      title: "Group Sessions",
      description: "Weekly group sessions for general doubt solving and peer-to-peer learning.",
      color: "text-pink-600"
    },
    {
      icon: GraduationCap,
      title: "JoSAA Support",
      description: "Complete JoSAA counselling guidance for college and branch selection.",
      color: "text-indigo-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Conquer JEE
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive platform designed specifically for JEE aspirants, with every tool and support system you need for success.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2" data-testid={`feature-title-${feature.title.toLowerCase().replace(' ', '-')}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`feature-description-${feature.title.toLowerCase().replace(' ', '-')}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
