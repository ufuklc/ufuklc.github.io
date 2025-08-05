import visionImage from '@/assets/vision-craft.jpg';

export const VisionSection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="lg:order-1">
            <div className="relative overflow-hidden rounded-lg leather-shadow">
              <img 
                src={visionImage}
                alt="Master craftsman working with premium leather"
                className="w-full h-[500px] object-cover smooth-transition hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
          
          {/* Right: Content */}
          <div className="lg:order-2 space-y-6">
            <h2 className="section-title">
              Our Vision & Values
            </h2>
            
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                We envision a world where traditional leather craftsmanship thrives 
                alongside modern manufacturing excellence. Our mission is to bridge 
                the gap between time-honored techniques and contemporary quality standards.
              </p>
              
              <p>
                <strong className="text-primary">Quality First:</strong> Every piece of leather 
                we source undergoes rigorous inspection to ensure it meets our 
                uncompromising standards for texture, durability, and appearance.
              </p>
              
              <p>
                <strong className="text-primary">Sustainable Practices:</strong> We partner 
                only with tanneries that employ responsible sourcing and 
                environmentally conscious processing methods.
              </p>
              
              <p>
                <strong className="text-primary">Global Reach:</strong> From small artisan 
                workshops to large-scale manufacturers, we serve clients worldwide 
                with the same dedication to excellence that has defined our legacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};