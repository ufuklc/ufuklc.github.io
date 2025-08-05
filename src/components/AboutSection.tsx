import aboutImage from '@/assets/about-leather.jpg';

export const AboutSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-6">
            <h2 className="section-title">
              About Our Heritage
            </h2>
            
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Founded in 1952, our family business has been at the forefront of 
                raw leather trading for over seven decades. We've built lasting 
                relationships with artisan tanneries and traditional craftsmen 
                across three continents.
              </p>
              
              <p>
                Our expertise lies in sourcing, grading, and distributing premium 
                raw leather materials to manufacturers who demand nothing but the finest. 
                From automotive to luxury goods, our leather forms the foundation 
                of exceptional products worldwide.
              </p>
              
              <p>
                Every hide tells a story of quality, tradition, and meticulous 
                craftsmanship – values we've carried forward through three generations 
                of dedicated service to the global leather industry.
              </p>
            </div>
          </div>
          
          {/* Right: Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg leather-shadow">
              <img 
                src={aboutImage}
                alt="Premium leather materials in our workshop"
                className="w-full h-[500px] object-cover smooth-transition hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};