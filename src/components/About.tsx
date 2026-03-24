import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-coffee-900 text-coffee-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?q=80&w=1974&auto=format&fit=crop" 
                alt="Coffee roasting process" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 border border-coffee-600 rounded-full z-0 opacity-50"></div>
            <div className="absolute -top-8 -right-8 w-32 h-32 border border-accent rounded-full z-0 opacity-50"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">The Joke's Difference</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
              We take coffee seriously, <br/><span className="italic text-coffee-400">so you don't have to.</span>
            </h2>
            <div className="space-y-6 text-coffee-100/80 font-light text-lg">
              <p>
                Founded in 2018, Joke's Coffee started with a simple belief: exceptional coffee shouldn't be pretentious. We source the top 1% of Arabica beans from sustainable farms around the world.
              </p>
              <p>
                Our master roasters treat each batch as a unique canvas, bringing out the inherent flavors of the bean's origin. From the high altitudes of Ethiopia to the volcanic soils of Colombia, we deliver a world-class tasting experience.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-serif text-accent mb-2">100%</h4>
                <p className="text-sm text-coffee-100/70 uppercase tracking-wider">Ethically Sourced</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-accent mb-2">Small</h4>
                <p className="text-sm text-coffee-100/70 uppercase tracking-wider">Batch Roasted</p>
              </div>
            </div>
            
            <button className="mt-10 px-8 py-4 border border-coffee-100 hover:bg-coffee-100 hover:text-coffee-900 rounded-full font-medium transition-colors">
              Read Our Full Story
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
