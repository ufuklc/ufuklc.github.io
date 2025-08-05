import { Card, CardContent } from './ui/card';
import cowhideImage from '@/assets/product-cowhide.jpg';
import sheepskinImage from '@/assets/product-sheepskin.jpg';
import goatskinImage from '@/assets/product-goatskin.jpg';
import calfImage from '@/assets/product-calf.jpg';
import suedeImage from '@/assets/product-suede.jpg';
import nubuckImage from '@/assets/product-nubuck.jpg';

const products = [
  {
    id: 1,
    name: 'Premium Cowhide',
    description: 'High-grade cowhide leather ideal for furniture, automotive, and heavy-duty applications. Known for durability and rich natural grain.',
    image: cowhideImage,
  },
  {
    id: 2,
    name: 'Soft Sheepskin',
    description: 'Luxuriously soft sheepskin perfect for garments, gloves, and interior applications. Excellent drape and comfort.',
    image: sheepskinImage,
  },
  {
    id: 3,
    name: 'Fine Goatskin',
    description: 'Premium goatskin with distinctive grain pattern. Ideal for luxury goods, bookbinding, and fine leather accessories.',
    image: goatskinImage,
  },
  {
    id: 4,
    name: 'Calf Leather',
    description: 'Smooth, fine-grain calf leather prized for its elegance. Perfect for high-end shoes, handbags, and luxury accessories.',
    image: calfImage,
  },
  {
    id: 5,
    name: 'Suede Finish',
    description: 'Velvety soft suede with distinctive napped surface. Excellent for fashion, footwear, and decorative applications.',
    image: suedeImage,
  },
  {
    id: 6,
    name: 'Nubuck Quality',
    description: 'Premium nubuck with fine, soft texture. Ideal for casual footwear, furniture, and contemporary leather goods.',
    image: nubuckImage,
  },
];

export const ProductsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-6">
            Our Premium Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our carefully curated selection of raw leather materials, 
            each chosen for its exceptional quality and unique characteristics.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden leather-shadow hover:shadow-xl smooth-transition border-border/50"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover smooth-transition group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 smooth-transition" />
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-primary mb-3 font-heading">
                  {product.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};