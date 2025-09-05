import { Card, CardContent } from "@/components/ui/card";

export function Mentors() {
  const mentors = [
    {
      name: "Sandeep Kumar Jha",
      title: "Founder, IIT Kanpur",
      bio: "Passionate about mentoring students and helping them achieve their IIT dreams through personalized guidance and strategic planning.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Akshat Jain",
      title: "Co-Founder, IIT Kanpur",
      bio: "Specializes in creating data-driven study plans and mental wellness coaching for competitive exam preparation.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Ashish Kumar Jha",
      title: "Co-Founder, IIT Kanpur",
      bio: "Expert in advanced problem-solving techniques and strategic exam preparation methodologies for JEE success.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Guided by Achievers from IIT Kanpur
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from the best. Our mentors are not just successful graduates, but passionate educators 
            committed to your success.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {mentors.map((mentor, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <img 
                  src={mentor.image}
                  alt={`Professional photo of ${mentor.name}`}
                  className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-primary/20 object-cover"
                  data-testid={`img-mentor-${mentor.name.toLowerCase().replace(' ', '-')}`}
                />
                <h3 className="text-xl font-bold text-card-foreground mb-2" data-testid={`text-mentor-name-${mentor.name.toLowerCase().replace(' ', '-')}`}>
                  {mentor.name}
                </h3>
                <p className="text-accent font-semibold mb-4" data-testid={`text-mentor-title-${mentor.name.toLowerCase().replace(' ', '-')}`}>
                  {mentor.title}
                </p>
                <p className="text-muted-foreground text-sm" data-testid={`text-mentor-bio-${mentor.name.toLowerCase().replace(' ', '-')}`}>
                  {mentor.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
