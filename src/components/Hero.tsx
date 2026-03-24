import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop" 
          alt="Coffee pouring" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-coffee-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4 block text-coffee-100">
            Roasted with passion
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight">
            Awaken Your <br/><span className="italic text-coffee-400">Senses</span>
          </h1>
          <p className="text-lg md:text-xl text-coffee-100 mb-10 max-w-xl mx-auto font-light">
            Ethically sourced, masterfully roasted coffee delivered straight to your door. Experience the perfect cup every morning.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-full font-medium transition-all flex items-center gap-2 group w-full sm:w-auto justify-center">
              Shop Fresh Roasts
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full font-medium transition-all w-full sm:w-auto justify-center">
              Our Story
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
