import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import dataEngineeringIcon from "@assets/generated_images/Data_Engineering_service_icons_03dffc07.png";
import aiSolutionsIcon from "@assets/generated_images/AI_Solutions_service_icons_7604ff0b.png";
import digitalTransformationIcon from "@assets/generated_images/Digital_Transformation_service_icons_22c51be2.png";
import backgroundPattern from "@assets/generated_images/Indian_geometric_background_pattern_c18bf85c.png";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  features: string[];
  onLearnMore: () => void;
}

function ServiceCard({ icon, title, description, features, onLearnMore }: ServiceCardProps) {
  return (
    <Card className="group hover-elevate border-l-4 border-l-primary/20 hover:border-l-primary transition-all duration-300">
      <CardContent className="p-8">
        <div className="w-16 h-16 mb-6 rounded-lg bg-primary/10 flex items-center justify-center">
          <img src={icon} alt={`${title} icon`} className="w-10 h-10 object-contain" />
        </div>
        
        <h3 className="text-2xl font-bold text-foreground mb-4">{title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
        
        <ul className="space-y-2 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Button 
          variant="ghost" 
          onClick={onLearnMore}
          className="group/btn p-0 h-auto font-medium text-primary hover:text-primary"
          data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn more
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}

export function Services() {
  const handleLearnMore = (service: string) => {
    console.log('Learn more clicked for:', service);
  };

  //todo: remove mock functionality
  const services = [
    {
      icon: dataEngineeringIcon,
      title: "Data, Analytic and Artificial Intelligence",
      description: "Build robust data pipelines and infrastructure that scales with your Indian business needs, ensuring compliance with local regulations.",
      features: [
        "Real-time data processing for Indian markets",
        "Cloud-native architecture on AWS/Azure India",
        "GDPR & local compliance frameworks",
        "Multi-language data support (Hindi, English)"
      ]
    },
    {
      icon: aiSolutionsIcon,
      title: "AI Solutions",
      description: "Implement cutting-edge AI and machine learning solutions tailored for Indian business contexts and customer behaviors.",
      features: [
        "NLP for Indian languages",
        "Computer vision for retail & manufacturing",
        "Predictive analytics for Indian markets",
        "MLOps deployment and monitoring"
      ]
    },
    {
      icon: digitalTransformationIcon,
      title: "Digital Transformation",
      description: "End-to-end digital transformation services that modernize your operations while respecting Indian business culture.",
      features: [
        "Legacy system modernization",
        "Process automation & RPA",
        "Mobile-first customer experiences",
        "Digital payment integration (UPI, Wallets)"
      ]
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden" id="services">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src={backgroundPattern} 
          alt="Indian geometric pattern" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Explore our Engineering, AI & Data services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our global team of specialists advise, design, implement, and run industry solutions 
            specifically crafted for the Indian market.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
              onLearnMore={() => handleLearnMore(service.title)}
            />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button 
            size="lg"
            onClick={() => handleLearnMore('All Services')}
            data-testid="button-view-all-services"
          >
            View All Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Services;