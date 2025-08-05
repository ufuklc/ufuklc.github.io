import heroImage from '@/assets/hero-leather.jpg';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-start">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <div className="text-left space-y-6">
          <h1 className="hero-title leading-tight">
            Premium Raw
            <br />
            Leather Trading
          </h1>
          
          <div className="max-w-2xl space-y-4">
            <p className="hero-subtitle">
              Sourcing the finest quality raw leather materials from traditional craftsmen 
              and tanneries around the world.
            </p>
            <p className="hero-subtitle">
              Three generations of expertise in leather trade, 
              delivering excellence to manufacturers worldwide.
            </p>
          </div>
        </div>
      </div>
      
      {/* Smooth Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          className="w-full h-16 text-background" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};