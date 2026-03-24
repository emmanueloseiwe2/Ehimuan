import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-coffee-900 text-coffee-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold tracking-widest uppercase mb-6 block">Joke's</a>
            <p className="text-coffee-100/70 mb-6 font-light">
              Elevating your daily ritual with ethically sourced, masterfully roasted coffee.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-coffee-100/70 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-coffee-100/70 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-coffee-100/70 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Shop</h4>
            <ul className="space-y-3 text-coffee-100/70 font-light">
              <li><a href="#" className="hover:text-accent transition-colors">All Coffee</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Single Origin</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Blends</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Equipment</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Merchandise</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">About</h4>
            <ul className="space-y-3 text-coffee-100/70 font-light">
              <li><a href="#" className="hover:text-accent transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Sourcing</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Roasting Process</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-coffee-100/70 font-light">
              <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Track Order</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-coffee-100/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-coffee-100/50 text-sm">
            &copy; {new Date().getFullYear()} Joke's Coffee. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-coffee-100/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
