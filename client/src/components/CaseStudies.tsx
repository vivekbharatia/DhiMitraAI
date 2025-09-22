import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";

interface CaseStudyProps {
  title: string;
  subtitle: string;
  description: string;
  metrics: Array<{ label: string; value: string; icon: React.ReactNode }>;
  industry: string;
  onLearnMore: () => void;
  isReversed?: boolean;
}

function CaseStudyCard({ title, subtitle, description, metrics, industry, onLearnMore, isReversed = false }: CaseStudyProps) {
  return (
    <Card className="overflow-hidden hover-elevate">
      <CardContent className={`p-0 ${isReversed ? 'md:flex-row-reverse' : ''} md:flex`}>
        {/* Content */}
        <div className="flex-1 p-8 md:p-12">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
            {industry}
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{title}</h3>
          <h4 className="text-lg text-primary mb-6">{subtitle}</h4>
          <p className="text-muted-foreground mb-8 leading-relaxed">{description}</p>
          
          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg mr-3">
                    {metric.icon}
                  </div>
                </div>
                <div className="font-bold text-2xl text-foreground">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
          
          <Button 
            variant="ghost" 
            onClick={onLearnMore}
            className="group p-0 h-auto font-medium text-primary hover:text-primary"
            data-testid={`button-case-study-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            Learn more
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        {/* Visual Placeholder */}
        <div className="flex-1 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center min-h-[300px]">
          <div className="text-center">
            <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-12 w-12 text-primary" />
            </div>
            <div className="text-muted-foreground font-medium">Case Study Visual</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CaseStudies() {
  const handleLearnMore = (caseStudy: string) => {
    console.log('Case study learn more clicked:', caseStudy);
  };

  const handleViewAll = () => {
    console.log('View all case studies clicked');
  };

  //todo: remove mock functionality
  const caseStudies = [
    {
      title: "Transforming Indian Banking with AI",
      subtitle: "Leading Private Bank Modernization",
      description: "Helped India's leading private bank implement AI-powered fraud detection and customer service automation, resulting in improved security and customer satisfaction across 2000+ branches.",
      industry: "Financial Services",
      metrics: [
        { label: "Fraud Reduction", value: "85%", icon: <TrendingUp className="h-5 w-5 text-primary" /> },
        { label: "Response Time", value: "<2min", icon: <Zap className="h-5 w-5 text-primary" /> },
        { label: "Customers Served", value: "10M+", icon: <Users className="h-5 w-5 text-primary" /> }
      ]
    },
    {
      title: "Smart Manufacturing for MSMEs",
      subtitle: "IoT-Driven Production Optimization",
      description: "Enabled 50+ Indian MSMEs in manufacturing to adopt smart factory solutions with IoT sensors and AI analytics, improving productivity while keeping costs manageable for small businesses.",
      industry: "Manufacturing",
      metrics: [
        { label: "Productivity Gain", value: "40%", icon: <TrendingUp className="h-5 w-5 text-primary" /> },
        { label: "Cost Reduction", value: "₹50L", icon: <Zap className="h-5 w-5 text-primary" /> },
        { label: "Factories Upgraded", value: "50+", icon: <Users className="h-5 w-5 text-primary" /> }
      ]
    },
    {
      title: "E-commerce Intelligence Platform",
      subtitle: "Regional Market Analytics",
      description: "Built a comprehensive analytics platform for India's fastest-growing e-commerce company, providing real-time insights into regional buying patterns and inventory optimization across Tier 2 & 3 cities.",
      industry: "E-commerce",
      metrics: [
        { label: "Sales Increase", value: "65%", icon: <TrendingUp className="h-5 w-5 text-primary" /> },
        { label: "Inventory Efficiency", value: "90%", icon: <Zap className="h-5 w-5 text-primary" /> },
        { label: "Cities Covered", value: "200+", icon: <Users className="h-5 w-5 text-primary" /> }
      ]
    }
  ];

  return (
    <section className="py-24 bg-muted/20" id="case-studies">
      <div className="container px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Success Stories from India
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover how we've helped Indian enterprises across industries achieve remarkable 
            transformations with our data and AI solutions.
          </p>
        </div>
        
        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <CaseStudyCard
              key={index}
              title={study.title}
              subtitle={study.subtitle}
              description={study.description}
              industry={study.industry}
              metrics={study.metrics}
              onLearnMore={() => handleLearnMore(study.title)}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button 
            size="lg"
            onClick={handleViewAll}
            data-testid="button-view-all-case-studies"
          >
            See All Success Stories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;