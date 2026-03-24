import { motion } from 'motion/react';
import { ShoppingBag, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Ethiopia Yirgacheffe",
    roast: "Light Roast",
    price: "$22.00",
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1964&auto=format&fit=crop",
    tags: ["Floral", "Citrus", "Honey"]
  },
  {
    id: 2,
    name: "Colombia Supremo",
    roast: "Medium Roast",
    price: "$19.00",
    rating: 4.8,
    reviews: 96,
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=1974&auto=format&fit=crop",
    tags: ["Chocolate", "Caramel", "Nutty"]
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    roast: "Dark Roast",
    price: "$21.00",
    rating: 4.7,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop",
    tags: ["Earthy", "Spicy", "Full-bodied"]
  },
  {
    id: 4,
    name: "Joke's Signature Blend",
    roast: "Medium-Dark Roast",
    price: "$24.00",
    rating: 5.0,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1620189507195-68309c04c4d0?q=80&w=1974&auto=format&fit=crop",
    tags: ["Balanced", "Smooth", "Rich"]
  }
];

export default function FeaturedProducts() {
  return (
    <section id="shop" className="py-24 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">Our Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif text-coffee-900">Featured Roasts</h2>
          </div>
          <button className="text-coffee-900 border-b border-coffee-900 pb-1 hover:text-accent hover:border-accent transition-colors self-start md:self-auto font-medium">
            View All Coffee
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-coffee-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-coffee-900">
                  {product.roast}
                </div>
                <button className="absolute bottom-4 right-4 bg-coffee-900 text-white p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent shadow-lg">
                  <ShoppingBag size={20} />
                </button>
              </div>
              
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Star size={14} className="fill-accent text-accent" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-coffee-600">({product.reviews})</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-coffee-900 mb-1">{product.name}</h3>
                <p className="text-coffee-600 text-sm mb-3">{product.tags.join(" • ")}</p>
                <p className="font-medium text-coffee-50 bg-coffee-800 px-3 py-1 rounded-md inline-block">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
