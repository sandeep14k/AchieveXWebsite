import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { WhyAchieveX } from "@/components/sections/why-achievex";
import { Features } from "@/components/sections/features";
import { Mentors } from "@/components/sections/mentors";
import { Pricing } from "@/components/sections/pricing";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <WhyAchieveX />
      <Features />
      <Mentors />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
