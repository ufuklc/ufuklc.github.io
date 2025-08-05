export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold font-heading">
              LeatherCraft Trading
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Three generations of excellence in raw leather trading. 
              Connecting traditional craftsmanship with modern manufacturing needs.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-heading">
              Company
            </h4>
            <div className="space-y-2">
              <p className="text-primary-foreground/80">About Our Heritage</p>
              <p className="text-primary-foreground/80">Our Vision & Values</p>
              <p className="text-primary-foreground/80">Product Catalog</p>
              <p className="text-primary-foreground/80">Contact Us</p>
            </div>
          </div>
          
          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-heading">
              Contact Information
            </h4>
            <div className="space-y-2 text-primary-foreground/80">
              <p>123 Leather District Avenue</p>
              <p>Istanbul, Turkey</p>
              <p>+90 212 555 0123</p>
              <p>info@leathercrafttrading.com</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 LeatherCraft Trading. All rights reserved. | Established 1952
          </p>
        </div>
      </div>
    </footer>
  );
};