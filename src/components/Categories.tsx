import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: "Single Origin",
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=1974&auto=format&fit=crop",
    desc: "Distinct flavors from specific regions."
  },
  {
    name: "Espresso Blends",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=2030&auto=format&fit=crop",
    desc: "Rich, bold, and perfectly balanced."
  },
  {
    name: "Equipment",
    image: "https://images.unsplash.com/photo-1585494156145-1c60a4fe952b?q=80&w=1974&auto=format&fit=crop",
    desc: "Everything you need to brew."
  }
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-coffee-900 mb-4">Shop by Category</h2>
          <p className="text-coffee-600 max-w-2xl mx-auto">Explore our curated selection of coffees and brewing gear.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div 
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                  <h3 className="text-3xl font-serif font-bold mb-2">{category.name}</h3>
                  <p className="text-white/90 mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">{category.desc}</p>
                  <div className="w-12 h-12 rounded-full bg-white text-coffee-900 flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
