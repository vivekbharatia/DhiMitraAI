import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_background_with_Indian_AI_elements_b355ae7b.png";

export function Hero() {
  const handleGetStarted = () => {
    console.log('Get Started clicked');
  };

  const handleWatchDemo = () => {
    console.log('Watch Demo clicked');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="AI and Data Transformation" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm bg-background/80 backdrop-blur mb-8">
            <span className="text-primary font-medium">🇮🇳</span>
            <span className="ml-2 text-muted-foreground">Leading India's Digital Transformation</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Transform the heart of your
            <span className="text-primary block">business operations</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Leverage engineering-led design, deep industry knowledge, and AI-driven insights to transform 
            the technology platforms at the heart of your Indian business.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={handleGetStarted}
              className="px-8 py-4 text-lg"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={handleWatchDemo}
              className="px-8 py-4 text-lg bg-background/50 backdrop-blur border-border/50"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
              <div className="text-muted-foreground mt-2">Indian Enterprises Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">₹500Cr+</div>
              <div className="text-muted-foreground mt-2">Value Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
              <div className="text-muted-foreground mt-2">Support Across India</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;