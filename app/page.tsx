"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ShoppingCart, Star, CheckCircle, Leaf, HeartPulse, Flame, ArrowRight, ClipboardList } from "lucide-react";
import { HairTestModal } from "@/components/HairTestModal";
import { UniversalTestModal } from "@/components/UniversalTestModal";
import { PremiumEnrollModal } from "@/components/PremiumEnrollModal";
import { AIChat } from "@/components/AIChat";

// Initial product data from the request
type Category = "all" | "hair" | "skin" | "gut" | "body" | "mind";

interface Product {
  id: string;
  name: string;
  category: "hair" | "skin" | "gut" | "body" | "mind";
  price: number;
  popularity: number;
  description: string;
  image: string;
}

const productsData: Product[] = [
  { id: "p1", name: "Hairfall Hair Regrowth", category: "hair", price: 1499, popularity: 98, description: "Natural solution specifically designed to address root causes of hairfall.", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=400&h=300&fit=crop" },
  { id: "p2", name: "Better Skin", category: "skin", price: 1299, popularity: 85, description: "Natural solution specifically designed to address root causes of bad skin.", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=400&h=300&fit=crop" },
  { id: "p3", name: "Healthy Gut", category: "gut", price: 899, popularity: 90, description: "Natural solution specifically designed to address root causes of gut issues.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&h=300&fit=crop" },
  { id: "p4", name: "Glowing Skin", category: "skin", price: 1599, popularity: 95, description: "Natural solution specifically designed to address root causes of dull skin.", image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=400&h=300&fit=crop" },
  { id: "p5", name: "Anti Aging", category: "skin", price: 1999, popularity: 82, description: "Natural solution specifically designed to address root causes of aging.", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=400&h=300&fit=crop" },
  { id: "p6", name: "Body Growth", category: "body", price: 1199, popularity: 70, description: "Natural solution specifically designed to address root causes of slow growth.", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&h=300&fit=crop" },
  { id: "p7", name: "Kidney Health", category: "body", price: 1399, popularity: 75, description: "Natural solution specifically designed to address root causes of kidney issues.", image: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=400&h=300&fit=crop" },
  { id: "p8", name: "Better Digestion", category: "gut", price: 849, popularity: 88, description: "Natural solution specifically designed to address root causes of indigestion.", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400&h=300&fit=crop" },
  { id: "p9", name: "Body Detox", category: "body", price: 1249, popularity: 80, description: "Natural solution specifically designed to address root causes of toxins.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=400&h=300&fit=crop" },
  { id: "p10", name: "Fasting Rules", category: "mind", price: 499, popularity: 65, description: "Natural solution specifically designed to address root causes of unhealthy habits.", image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=400&h=300&fit=crop" },
  { id: "p11", name: "Reset Your Mind", category: "mind", price: 799, popularity: 78, description: "Natural solution specifically designed to address root causes of mental block.", image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?q=80&w=400&h=300&fit=crop" },
  { id: "p12", name: "Stress Relief", category: "mind", price: 999, popularity: 92, description: "Natural solution specifically designed to address root causes of stress.", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&h=300&fit=crop" },
  { id: "p13", name: "Depression Relief", category: "mind", price: 1499, popularity: 86, description: "Natural solution specifically designed to address root causes of depression.", image: "https://images.unsplash.com/photo-1444312645910-fa170eb89115?q=80&w=400&h=300&fit=crop" },
];

const testimonials = [
  {
    name: "Aarti S.",
    feedback: "The 'Better Skin' protocol completely cleared my skin issues without chemicals. Truly life-changing!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&fit=crop",
  },
  {
    name: "Rohan M.",
    feedback: "I noticed significant hair regrowth after strictly following the natural holistic guidelines for 3 months.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&h=150&fit=crop",
  },
  {
    name: "Kiran P.",
    feedback: "Dealing with gut issues for years. The digestion solutions changed the way I feel every single day.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&h=150&fit=crop",
  },
];

export default function Page() {
  const [cart, setCart] = useState<string[]>([]);
  const [isAdded, setIsAdded] = useState<string | null>(null);
  const [isHairTestOpen, setIsHairTestOpen] = useState(false);
  const [isUniversalTestOpen, setIsUniversalTestOpen] = useState(false);
  const [enrollModalCategory, setEnrollModalCategory] = useState<"hair" | "skin" | null>(null);
  
  const [filterCategory, setFilterCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<"popularity" | "price_low" | "price_high">("popularity");

  const addToCart = (product: string) => {
    setCart([...cart, product]);
    setIsAdded(product);
    setTimeout(() => setIsAdded(null), 2000);
  };

  const displayedProducts = React.useMemo(() => {
    let filtered = filterCategory === "all" ? productsData : productsData.filter(p => p.category === filterCategory);
    
    return [...filtered].sort((a, b) => {
      if (sortBy === "popularity") return b.popularity - a.popularity;
      if (sortBy === "price_low") return a.price - b.price;
      if (sortBy === "price_high") return b.price - a.price;
      return 0;
    });
  }, [filterCategory, sortBy]);

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800 relative selection:bg-green-200">
      
      {/* HEADER / NAVIGATION */}
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-2xl text-green-800">
            <Leaf className="w-8 h-8 text-green-600" />
            <span>TryNeo.</span>
          </div>
          <nav className="hidden md:flex gap-6 font-semibold text-green-900 items-center">
            <button onClick={() => setIsUniversalTestOpen(true)} className="border-2 border-green-600 text-green-700 px-4 py-2 rounded-xl hover:bg-green-50 hover:shadow-md transition-all flex items-center gap-2 font-bold shadow-sm">
              <ClipboardList className="w-5 h-5 text-green-600" /> Free Test
            </button>
            <a href="#" className="hover:text-green-600 transition-colors">Home</a>
            
            <a href="#" className="hover:text-green-600 transition-colors">Product</a>

            <a href="#" className="hover:text-green-600 transition-colors">Services</a>
            <a href="#" className="hover:text-green-600 transition-colors">Coaching</a>
          </nav>
        </div>
        <div className="relative cursor-pointer flex items-center justify-center p-3 rounded-full hover:bg-green-100 transition-colors">
          <ShoppingCart className="w-6 h-6 text-green-800" />
          {cart.length > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-white">
              {cart.length}
            </span>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-100 via-green-50 to-emerald-50 text-center p-6 pt-24 overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply blur-3xl opacity-50"></div>
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply blur-3xl opacity-50"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-4xl flex flex-col items-center"
        >
          <motion.div 
            animate={{ scale: [1, 1.02, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="px-5 py-3 rounded-full bg-green-100/90 text-green-950 font-bold text-sm md:text-base mb-8 inline-flex items-center text-center gap-3 border border-green-300 shadow-sm max-w-3xl"
          >
            <HeartPulse className="w-5 h-5 shrink-0 text-green-600 animate-pulse" /> 
            TryNeo Worlds Best Holistic Health Solution Platform provide Natural solution with product and detailed Video solution
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-green-950 leading-tight">
            Transform Your Health <br />
            <span className="text-green-600">Naturally</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-600 max-w-2xl font-medium">
            Discover balance through Ayurveda + Herbal + Naturopathy-based treatments crafted for your lifelong well-being.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-transform active:scale-95 shadow-lg shadow-green-200">
              Explore Products
            </button>
            <button 
              onClick={() => setIsHairTestOpen(true)}
              className="bg-white border-2 border-green-600 text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition-transform active:scale-95 shadow-md"
            >
              Start Hair Test
            </button>
          </div>
        </motion.div>
      </section>


      {/* PHILOSOPHY SECTION */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-extrabold mb-6 text-green-950">100% Natural Healing</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            🌿 Ayurveda, Herbal aur Naturopathy ka combination use karke hum body ko naturally heal karte hain. 
            Root cause ko target karein, without harmful side effects.
          </p>
        </motion.div>
      </section>

      {/* TRUST SECTION */}
      <section className="bg-green-50 py-20 px-6 md:px-10 border-y border-green-100/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-green-900">
            Trusted by Thousands of Users
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-24">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <h3 className="text-5xl font-black text-green-600 mb-2">10k+</h3>
              <p className="text-gray-600 font-medium">Customers</p>
            </motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-5xl font-black text-green-600 mb-2">5k+</h3>
              <p className="text-gray-600 font-medium">Transformations</p>
            </motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-5xl font-black text-green-600 mb-2 flex items-center gap-1">
                4.9 <Star className="w-8 h-8 fill-yellow-400 text-yellow-400 -mt-1" />
              </h3>
              <p className="text-gray-600 font-medium">Average Rating</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto bg-white/50">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-green-950 mb-4">Premium Natural Solution</h2>
          <p className="text-gray-600 text-lg">Pick the right natural healing path for your exact needs.</p>
        </div>
        
        {/* Filter and Sort Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 bg-white p-4 rounded-2xl shadow-sm border border-green-50">
          <div className="flex flex-wrap gap-2 justify-center">
            {(["all", "hair", "skin", "gut", "body", "mind"] as Category[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold capitalize transition-all ${
                  filterCategory === cat
                    ? "bg-green-600 text-white shadow-md shadow-green-200"
                    : "bg-green-50 text-green-800 hover:bg-green-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-3 items-center shrink-0">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-green-500 focus:border-green-500 block p-3 outline-none font-medium cursor-pointer"
            >
              <option value="popularity">Popularity</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedProducts.map((product, index) => {
            const isHighlighted = product.name === "Hairfall Hair Regrowth";
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (index % 4) * 0.1 }}
                key={product.id}
                className={`group relative rounded-3xl transition-shadow duration-300 bg-white shadow-sm border border-gray-100 flex flex-col justify-between overflow-hidden h-full ${
                  isHighlighted ? "ring-2 ring-yellow-400 shadow-xl shadow-yellow-100" : "hover:shadow-xl hover:shadow-green-100"
                }`}
              >
                {/* Image Section */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <Image fill src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {isHighlighted && (
                    <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-950 text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
                      Bestseller
                    </span>
                  )}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-bold p-1.5 px-3 rounded-full shadow-sm flex items-center gap-1 z-10">
                     <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {product.popularity}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex gap-2 items-center mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1">
                      {product.category === 'hair' ? '✨' : product.category === 'skin' ? '💧' : product.category === 'gut' ? '🍵' : product.category === 'mind' ? '🧘' : '🌿'}
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-green-700 transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-500 mb-6 leading-relaxed text-sm flex-grow">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 font-medium line-through">₹{Math.floor(product.price * 1.5)}</span>
                      <span className="text-2xl font-black text-green-700">
                        ₹{product.price}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product.name)}
                      disabled={isAdded === product.name}
                      className={`px-5 py-3 rounded-xl font-bold inline-flex justify-center items-center gap-2 transition-all active:scale-95 ${
                        isAdded === product.name 
                          ? "bg-green-100 text-green-700" 
                          : "bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200"
                      }`}
                    >
                      {isAdded === product.name ? (
                        <>
                          <CheckCircle className="w-5 h-5" /> Added
                        </>
                      ) : (
                        "Add to Cart"
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIALS (Completed section) */}
      <section className="bg-emerald-900 text-emerald-50 py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Results from Real People
            </h2>
            <p className="text-emerald-200/80">Don&apos;t just take our word for it.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-emerald-800/50 p-8 border border-emerald-700 rounded-3xl"
              >
                <div className="flex gap-1 mb-6">
                  {Array(testi.rating).fill(0).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg italic mb-6 leading-relaxed">
                  &quot;{testi.feedback}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold relative overflow-hidden">
                  {testi.image ? (
                    <Image fill src={testi.image} alt={testi.name} referrerPolicy="no-referrer" className="object-cover rounded-full" />
                  ) : (
                    testi.name[0]
                  )}
                </div>
                  <div>
                    <h4 className="font-bold text-white">{testi.name}</h4>
                    <p className="text-xs text-emerald-300">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-emerald-950 text-emerald-50/70 border-t border-emerald-900 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-emerald-800/50 pb-12">
          
          {/* About Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-2xl text-white mb-6">
              <Leaf className="w-8 h-8 text-green-500" />
              <span>TryNeo.</span>
            </div>
            <p className="mb-6 leading-relaxed">
              Providing natural, holistic healing through Ayurveda and Naturopathy. Empowering you to reverse issues without harmful chemicals.
            </p>
          </div>

          {/* Core Products */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Products</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-green-400 transition-colors">Hairfall & Regrowth</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Glowing Skin Solution</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Healthy Gut Pack</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Stress Relief Tea</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Body Detox Protocol</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-green-400 transition-colors">Free Health Assessment</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Holistic Coaching</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Video Masterclasses</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Dietary Consultation</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">1-on-1 Mentorship</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Contact</h4>
            <ul className="space-y-3">
              <li className="flex flex-col">
                <span className="text-emerald-400 text-sm">Email</span>
                <a href="mailto:support@tryneo.com" className="text-white hover:text-green-400 transition-colors">support@tryneo.com</a>
              </li>
              <li className="flex flex-col mt-4">
                <span className="text-emerald-400 text-sm">Phone</span>
                <a href="tel:+919876543210" className="text-white hover:text-green-400 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex flex-col mt-4">
                <span className="text-emerald-400 text-sm">Location</span>
                <span className="text-white">New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Privacy */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>© 2026 TryNeo Natural Sciences. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white transition-colors">Legal Disclaimer</a>
          </div>
        </div>
      </footer>

      <HairTestModal isOpen={isHairTestOpen} onClose={() => setIsHairTestOpen(false)} />
      <UniversalTestModal 
        isOpen={isUniversalTestOpen} 
        onClose={() => setIsUniversalTestOpen(false)} 
        onOpenEnroll={(cat) => {
          setIsUniversalTestOpen(false);
          setEnrollModalCategory(cat);
        }}
      />
      <PremiumEnrollModal isOpen={enrollModalCategory !== null} onClose={() => setEnrollModalCategory(null)} category={enrollModalCategory} />
      <AIChat />
    </div>
  );
}
