import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  details: string[];
}

function ContactCard({ icon, title, details }: ContactCardProps) {
  return (
    <Card className="hover-elevate">
      <CardContent className="p-6 text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
        <h3 className="font-semibold text-foreground mb-3">{title}</h3>
        {details.map((detail, index) => (
          <p key={index} className="text-muted-foreground text-sm mb-1">{detail}</p>
        ))}
      </CardContent>
    </Card>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
    alert('Thank you for your inquiry! We\'ll get back to you within 24 hours.');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  //todo: remove mock functionality
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Headquarters",
      details: [
        "Bangalore, Karnataka",
        "Cyber City, Electronic City",
        "India - 560100"
      ]
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Phone",
      details: [
        "+91 80 4567 8900",
        "+91 98765 43210",
        "Toll-free: 1800 123 4567"
      ]
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email",
      details: [
        "hello@dhimitra.ai",
        "partnerships@dhimitra.ai",
        "careers@dhimitra.ai"
      ]
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Business Hours",
      details: [
        "Mon - Fri: 9:00 AM - 7:00 PM",
        "Saturday: 10:00 AM - 4:00 PM",
        "IST (UTC +5:30)"
      ]
    }
  ];

  return (
    <section className="py-24 bg-muted/20" id="contact">
      <div className="container px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's Transform Your Business Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to embark on your digital transformation journey? Our team of experts 
            is here to help you every step of the way.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Get in Touch</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    data-testid="input-name"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>
                
                <Input
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  data-testid="input-company"
                />
                
                <Select onValueChange={(value) => handleInputChange('service', value)}>
                  <SelectTrigger data-testid="select-service">
                    <SelectValue placeholder="Service of Interest" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="data-engineering">Data, Analytic and Artificial Intelligence</SelectItem>
                    <SelectItem value="ai-solutions">AI Solutions</SelectItem>
                    <SelectItem value="digital-transformation">Digital Transformation</SelectItem>
                    <SelectItem value="consultation">General Consultation</SelectItem>
                    <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                  </SelectContent>
                </Select>
                
                <Textarea
                  placeholder="Tell us about your project and requirements..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  data-testid="textarea-message"
                />
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  data-testid="button-submit-contact"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <ContactCard
                  key={index}
                  icon={info.icon}
                  title={info.title}
                  details={info.details}
                />
              ))}
            </div>
            
            {/* Map Placeholder */}
            <Card className="overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-muted-foreground">
                    Interactive Map
                    <div className="text-sm">Bangalore Office Location</div>
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Office Locations */}
            <Card>
              <CardHeader>
                <CardTitle>Our Presence Across India</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">Bangalore</span>
                    <span className="text-primary">Headquarters</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">Mumbai</span>
                    <span className="text-muted-foreground">Regional Office</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">Delhi NCR</span>
                    <span className="text-muted-foreground">Sales Office</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Hyderabad</span>
                    <span className="text-muted-foreground">Development Center</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;