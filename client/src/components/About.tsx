import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, Globe, Heart, ArrowRight } from "lucide-react";
import backgroundPattern from "@assets/generated_images/Indian_geometric_background_pattern_c18bf85c.png";

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <Card className="text-center hover-elevate">
      <CardContent className="p-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-foreground mb-4">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

export function About() {
  const handleJoinUs = () => {
    console.log('Join us clicked');
  };

  const handleLearnMore = () => {
    console.log('Learn more about us clicked');
  };

  //todo: remove mock functionality
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Indian Heritage",
      description: "Deeply rooted in Indian culture and business practices, we understand the unique challenges and opportunities in the Indian market."
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Global Standards",
      description: "Combining international best practices with local insights to deliver world-class solutions that work in the Indian context."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Proven Excellence",
      description: "Recognized experts in data engineering, AI, and digital transformation with a track record of successful Indian enterprise projects."
    }
  ];

  const awards = [
    "Top 10 AI Consulting Firms in India - 2024",
    "Excellence in Digital Transformation - CII",
    "Best Data Engineering Solutions - NASSCOM",
    "Innovation in AI for Indian SMEs - TiE Award"
  ];

  return (
    <section className="py-24 relative overflow-hidden" id="about">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src={backgroundPattern} 
          alt="Indian geometric pattern" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container px-6 relative z-10">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Column */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering India's Digital Future
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              DhiMitra.ai represents the perfect blend of cutting-edge technology and deep understanding 
              of Indian business culture. We're not just consultants – we're your trusted partners in 
              navigating India's digital transformation journey.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Founded by industry veterans with decades of experience in both Silicon Valley and Indian 
              markets, we bridge the gap between global innovation and local implementation. Our team 
              understands the nuances of Indian business practices, regulatory requirements, and 
              customer behaviors.
            </p>
            <Button 
              size="lg"
              onClick={handleLearnMore}
              data-testid="button-learn-more-about"
            >
              Learn More About Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          {/* Right Column - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center p-6 bg-card rounded-lg border">
              <div className="text-3xl font-bold text-primary mb-2">8+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Expert Team</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Indian States</div>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <div className="text-3xl font-bold text-primary mb-2">24x7</div>
              <div className="text-muted-foreground">Local Support</div>
            </div>
          </div>
        </div>
        
        {/* Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              What Sets Us Apart
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our unique approach combines global expertise with deep Indian market knowledge
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ValueCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </div>
        
        {/* Awards */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            Recognition & Awards
          </h3>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {awards.map((award, index) => (
              <Badge key={index} variant="secondary" className="px-4 py-2 text-sm">
                {award}
              </Badge>
            ))}
          </div>
          
          <div className="bg-primary/5 rounded-2xl p-12 border border-primary/10">
            <blockquote className="text-xl md:text-2xl text-foreground font-medium mb-6 italic">
              "Leading transformation at the heart of our clients' operations, we are renowned 
              in the Indian market for engineering the core of mission-critical processes."
            </blockquote>
            <div className="text-primary font-semibold">Rajesh Kumar, Founder & CEO, DhiMitra.ai</div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <Button 
            size="lg"
            onClick={handleJoinUs}
            data-testid="button-join-us"
          >
            Join Our Team
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default About;