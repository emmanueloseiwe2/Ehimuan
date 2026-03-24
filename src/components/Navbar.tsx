import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-coffee-50/60 backdrop-blur-md border-b border-coffee-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 -ml-2 md:hidden">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="hidden md:flex space-x-8">
              <a href="#shop" className="text-sm font-medium hover:text-accent transition-colors">Shop</a>
              <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">Our Story</a>
              <a href="#locations" className="text-sm font-medium hover:text-accent transition-colors">Locations</a>
            </div>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center">
            <a href="#" className="font-serif text-2xl font-bold tracking-widest uppercase">Joke's</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:text-accent transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="p-2 hover:text-accent transition-colors hidden sm:block">
              <User size={20} />
            </button>
            <button className="p-2 hover:text-accent transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 bg-accent text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-coffee-50 border-b border-coffee-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#shop" className="block px-3 py-3 text-base font-medium hover:bg-coffee-100 rounded-md">Shop</a>
              <a href="#about" className="block px-3 py-3 text-base font-medium hover:bg-coffee-100 rounded-md">Our Story</a>
              <a href="#locations" className="block px-3 py-3 text-base font-medium hover:bg-coffee-100 rounded-md">Locations</a>
              <a href="#account" className="block px-3 py-3 text-base font-medium hover:bg-coffee-100 rounded-md">Account</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
