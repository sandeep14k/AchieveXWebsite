import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CalendarCheck, GraduationCap, MapPin, TrendingUp, Star } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface FormData {
  name: string;
  email: string;
  phone: string;
  class: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    class: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.class) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        timestamp: new Date(),
        status: 'pending'
      });

      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', class: '' });
      
      toast({
        title: "Success!",
        description: "Your session has been booked. We'll contact you within 24 hours.",
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to submit your booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: GraduationCap,
      title: "1:1 Consultation",
      description: "Personal session with an IIT mentor to understand your goals and challenges.",
      color: "text-accent"
    },
    {
      icon: MapPin,
      title: "Personalized Roadmap",
      description: "Custom study plan tailored to your current level and target goals.",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "Assessment Report",
      description: "Detailed analysis of your strengths and areas for improvement.",
      color: "text-emerald-600"
    }
  ];

  return (
    <section id="book-session" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Ready to Unlock Your Potential?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Book a free, no-obligation counselling session with an IITian mentor and get a 
              personalized roadmap for your preparation.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Contact Form */}
            <Card className="shadow-xl">
              <CardContent className="p-8">
                {submitSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CalendarCheck className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Success!</h3>
                    <p className="text-muted-foreground">We'll contact you within 24 hours to schedule your free session.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-6">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-card-foreground mb-2 block">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          data-testid="input-name"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-card-foreground mb-2 block">
                          Email Address <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          data-testid="input-email"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-card-foreground mb-2 block">
                          Phone Number <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          required
                          data-testid="input-phone"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="class" className="text-sm font-medium text-card-foreground mb-2 block">
                          Current Status <span className="text-destructive">*</span>
                        </Label>
                        <Select value={formData.class} onValueChange={(value) => handleInputChange('class', value)}>
                          <SelectTrigger data-testid="select-class">
                            <SelectValue placeholder="Select your current status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="11th">Class 11th</SelectItem>
                            <SelectItem value="12th">Class 12th</SelectItem>
                            <SelectItem value="dropper">Dropper</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 text-lg font-bold shadow-lg hover:shadow-xl disabled:opacity-50"
                        data-testid="button-submit-form"
                      >
                        <CalendarCheck className="mr-2 h-5 w-5" />
                        {isSubmitting ? 'Booking...' : 'Book My Free Session'}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
            
            {/* Benefits */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-foreground mb-4">What You'll Get:</h3>
              </div>
              
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <benefit.icon className={`h-6 w-6 ${benefit.color}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1" data-testid={`benefit-title-${benefit.title.toLowerCase().replace(' ', '-')}`}>
                        {benefit.title}
                      </h4>
                      <p className="text-muted-foreground" data-testid={`benefit-description-${benefit.title.toLowerCase().replace(' ', '-')}`}>
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Card className="bg-muted">
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Founded by IIT Kanpur Graduates</p>
                  <div className="flex justify-center items-center space-x-1">
                    <GraduationCap className="h-5 w-5 text-accent" />
                    <span className="ml-2 text-foreground font-semibold" data-testid="text-founders">Expert Mentorship</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
