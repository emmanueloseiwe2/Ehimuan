import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-coffee-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-coffee-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-coffee-900 mb-4">Join the Coffee Club</h2>
          <p className="text-coffee-800 text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get 10% off your first order, plus exclusive access to limited roasts.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-full border border-coffee-400/30 bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
            <button 
              type="submit" 
              className="px-8 py-4 bg-coffee-900 hover:bg-coffee-800 text-white rounded-full font-medium transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-coffee-600 mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </motion.div>
      </div>
    </section>
  );
}
