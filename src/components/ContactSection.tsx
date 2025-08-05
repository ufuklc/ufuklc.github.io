import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Head Office',
    details: [
      '123 Leather District Avenue',
      'Industrial Zone, Istanbul 34000',
      'Turkey'
    ]
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    details: [
      '+90 212 555 0123',
      '+90 212 555 0124',
      'Fax: +90 212 555 0125'
    ]
  },
  {
    icon: Mail,
    title: 'Email Contact',
    details: [
      'info@leathercrafttrading.com',
      'sales@leathercrafttrading.com',
      'export@leathercrafttrading.com'
    ]
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: [
      'Monday - Friday: 8:00 AM - 6:00 PM',
      'Saturday: 9:00 AM - 4:00 PM',
      'Sunday: Closed'
    ]
  }
];

export const ContactSection = () => {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss your leather material needs? Our experienced team 
            is here to help you find the perfect raw materials for your projects.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <Card 
                key={index} 
                className="text-center p-6 leather-shadow hover:shadow-xl smooth-transition"
              >
                <CardContent className="p-0">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full mb-4">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-primary mb-3 font-heading">
                    {info.title}
                  </h3>
                  
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Map Placeholder */}
        <div className="w-full h-80 bg-muted rounded-lg overflow-hidden leather-shadow">
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <div className="text-center space-y-4">
              <MapPin className="h-12 w-12 text-primary mx-auto" />
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2 font-heading">
                  Visit Our Location
                </h3>
                <p className="text-muted-foreground">
                  Interactive map integration would be placed here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};