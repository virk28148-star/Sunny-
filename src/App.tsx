/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ChevronRight, ArrowRight, Smartphone, ShieldCheck, Zap, Camera } from 'lucide-react';
import { IPHONES, Product } from './constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroProduct = IPHONES[0];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md border-b border-zinc-200 py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="text-2xl font-semibold tracking-tighter flex items-center gap-1">
              <Smartphone className="w-6 h-6" />
              <span>iStore</span>
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500">
              <a href="#" className="hover:text-zinc-900 transition-colors">Store</a>
              <a href="#" className="hover:text-zinc-900 transition-colors">iPhone</a>
              <a href="#" className="hover:text-zinc-900 transition-colors">iPad</a>
              <a href="#" className="hover:text-zinc-900 transition-colors">Mac</a>
              <a href="#" className="hover:text-zinc-900 transition-colors">Support</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingBag className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden rounded-full"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-medium">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Store</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>iPhone</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>iPad</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Mac</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Support</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Badge variant="outline" className="mb-4 border-zinc-300 text-zinc-600 px-3 py-1">
                New Arrival
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
                {heroProduct.name}
              </h1>
              <p className="text-xl text-zinc-600 mb-8 max-w-lg leading-relaxed">
                {heroProduct.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full px-8 bg-zinc-900 text-white hover:bg-zinc-800">
                  Buy Now
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 border-zinc-300">
                  Learn More <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              <p className="mt-6 text-sm font-medium text-zinc-500">
                Starting from <span className="text-zinc-900">{formatPrice(heroProduct.price)}</span>
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-200/50 to-transparent rounded-full blur-3xl -z-10" />
              <img 
                src={heroProduct.image} 
                alt={heroProduct.name}
                className="w-full h-auto object-cover rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2">Explore the Lineup</h2>
              <p className="text-zinc-500">Find the iPhone that's right for you.</p>
            </div>
            <Button variant="link" className="text-zinc-900 font-semibold p-0">
              Compare all models <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {IPHONES.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group border-none shadow-none bg-zinc-50 hover:bg-zinc-100 transition-colors duration-500 overflow-hidden cursor-pointer" onClick={() => setSelectedProduct(product)}>
                  <CardHeader className="pb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-2xl font-bold tracking-tight">{product.name}</CardTitle>
                        <p className="text-sm text-zinc-500 mt-1">{product.color}</p>
                      </div>
                      <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm">
                        {formatPrice(product.price)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-8 flex justify-center">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-4 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {product.features.slice(0, 2).map((feature) => (
                        <span key={feature} className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full justify-between group-hover:bg-white transition-colors">
                      View Details <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-zinc-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8">
                  Designed for <br />
                  <span className="text-zinc-500">the way you live.</span>
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                      <Zap className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Unmatched Performance</h3>
                      <p className="text-zinc-400 leading-relaxed">
                        The A-series chips are the fastest ever in a smartphone, delivering incredible power and efficiency.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                      <Camera className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Pro Camera System</h3>
                      <p className="text-zinc-400 leading-relaxed">
                        Capture stunning photos and videos with advanced sensors and computational photography.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Privacy & Security</h3>
                      <p className="text-zinc-400 leading-relaxed">
                        Built-in protections like Face ID and end-to-end encryption keep your data safe and private.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-3xl overflow-hidden"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1000&auto=format&fit=crop" 
                    alt="iPhone Feature"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="absolute -bottom-8 -left-8 bg-zinc-800 p-8 rounded-3xl hidden lg:block">
                  <p className="text-3xl font-bold tracking-tighter">100%</p>
                  <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Recycled Aluminum</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 bg-zinc-50 border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
              <div className="col-span-2 lg:col-span-1">
                <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-1 mb-6">
                  <Smartphone className="w-5 h-5" />
                  <span>iStore</span>
                </a>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  The best place to buy your favorite Apple products in India. Experience premium service and support.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-6">Shop</h4>
                <ul className="space-y-4 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">iPhone</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">iPad</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Mac</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Watch</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-6">Services</h4>
                <ul className="space-y-4 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Apple Music</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Apple TV+</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">iCloud</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Apple Pay</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Track Order</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-zinc-900 transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <Separator className="mb-8 bg-zinc-200" />
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-400">
              <p>© 2024 iStore India. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-zinc-900 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-zinc-900 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-zinc-900 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 z-10 rounded-full bg-white/80 backdrop-blur-md"
                onClick={() => setSelectedProduct(null)}
              >
                <X className="w-5 h-5" />
              </Button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto bg-zinc-100">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <ScrollArea className="h-full pr-4">
                  <Badge className="mb-4 bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border-none">
                    {selectedProduct.category}
                  </Badge>
                  <h2 className="text-4xl font-bold tracking-tighter mb-2">{selectedProduct.name}</h2>
                  <p className="text-2xl font-medium text-zinc-500 mb-6">{formatPrice(selectedProduct.price)}</p>
                  
                  <Separator className="mb-6" />
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">Description</h4>
                      <p className="text-zinc-600 leading-relaxed">{selectedProduct.description}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4">Key Features</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedProduct.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                            <div className="w-2 h-2 rounded-full bg-zinc-900" />
                            <span className="text-sm font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button className="w-full h-14 rounded-2xl text-lg font-semibold bg-zinc-900 text-white hover:bg-zinc-800">
                        Add to Bag
                      </Button>
                      <p className="text-center text-xs text-zinc-400 mt-4">
                        Free delivery and easy returns on all orders.
                      </p>
                    </div>
                  </div>
                </ScrollArea>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
