import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, ShieldCheck, Leaf, Video, Pill, Timer, Sparkles, Star, Award, Gift, ArrowRight } from "lucide-react";

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: "hair" | "skin" | null;
}

const data = {
  hair: {
    title: "Premium Hair Transformation Combo",
    subtitle: "Hairfall + Dandruff + Grey Hair + Regrowth + Video Solutions",
    description: "Solve your Hair problem By Natural + Ayurved and Herbal + Modern Science + Video solution for natural and permanent solution.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    points: [
      "100% Organic & Ayurvedic Formulations",
      "Stops Hairfall in 14 Days Naturally",
      "Stimulates Dormant Hair Follicles",
      "Reverses Early Grey Hair Symptoms",
      "Flakes & Dandruff Clearance Protocol",
      "10-Part HD Video Masterclass Included",
      "Custom Diet Plan for Hair Growth",
      "Daily Habit Tracking Sheets",
      "VIP Community Access & Support",
      "No Harmful Chemicals or Minoxidil",
      "Focus on Root Cause (Gut & DHT)",
      "Premium Herbal Shampoo Included",
      "Cold-pressed Regrowth Essential Oils",
      "Metabolism Boosting Internal Herbs",
      "Stress-Reduction Guided Meditations",
      "Weekly Live Q&A with Experts",
      "Progress Tracking App Access",
      "Lifetime Access to Video Modules",
      "Money-Back Guarantee on Satisfaction",
      "Free Express Delivery Nationwide"
    ]
  },
  skin: {
    title: "Premium Skin Healing Combo",
    subtitle: "Skin Care + Pimple/Acne + Glowing Skin + Natural Treatment",
    description: "Achieve glass skin naturally with our Ayurvedic skin healing protocol + intensive video masterclass. Perfect for sensitive, acne-prone skin.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800",
    points: [
      "Deep Root-Cause Acne Treatment",
      "Evens Out Pigmentation & Dark Spots",
      "Natural Glass-Skin Glow Protocol",
      "15-Part Skincare Masterclass Video",
      "Gut-Cleansing Dietary Blueprint",
      "Hormonal Balance Herbal Supplements",
      "100% Chemical-Free Face Elixirs",
      "Pore-Shrinking Natural Toners",
      "Anti-Aging Cellular Turnover Hacks",
      "Scar Fading & Tissue Repair Guide",
      "Toxin Flushing Detox Recipes",
      "Stress-Acne Connection Meditations",
      "Daily Skin-Cycle Tracking Book",
      "Exclusive Access to Dermatology Experts",
      "Organic Neem & Turmeric Extracts",
      "Sun Damage Reversal Techniques",
      "Customized Routine for Your Skin Type",
      "Lifetime Updates on Skincare Course",
      "No Steroids or Harsh Acids Mentioned",
      "Visible Results Within First 21 Days"
    ]
  }
};

export function PremiumEnrollModal({ isOpen, onClose, category }: EnrollModalProps) {
  if (!category) return null;
  const content = data[category];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl relative my-8 overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/50 backdrop-blur-md text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image & CTA Section */}
            <div className="w-full md:w-5/12 bg-gray-900 relative text-white flex flex-col">
              <div 
                className="absolute inset-0 opacity-40 mix-blend-overlay"
                style={{ backgroundImage: `url(${content.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
              
              <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 font-bold px-3 py-1.5 rounded-full text-xs uppercase tracking-widest mb-6 w-max border border-yellow-500/30">
                  <Star className="w-4 h-4 fill-yellow-400" /> Bestseller Combo
                </div>
                <h2 className="text-3xl md:text-4xl font-black leading-tight mb-4 text-white">
                  {content.title}
                </h2>
                <p className="text-gray-300 mb-8 font-medium leading-relaxed">
                  {content.description}
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400"><Leaf className="w-5 h-5" /></div>
                    <div className="font-semibold text-sm">100% Ayurvedic Products</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400"><Video className="w-5 h-5" /></div>
                    <div className="font-semibold text-sm">Detailed Video Course</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400"><Award className="w-5 h-5" /></div>
                    <div className="font-semibold text-sm">Certified Natural Healing</div>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-white/10">
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-4xl font-black text-white">₹2,999</span>
                    <span className="text-lg text-gray-400 line-through mb-1">₹8,999</span>
                    <span className="text-sm font-bold text-green-400 mb-1 ml-auto">65% OFF Today</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-black text-lg py-4 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2 group">
                    Enroll Now & Transform <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1 font-medium">
                    <ShieldCheck className="w-4 h-4" /> 100% Secure Checkout
                  </p>
                </div>
              </div>
            </div>

            {/* Right Details Section */}
            <div className="w-full md:w-7/12 p-8 md:p-10 bg-gray-50 overflow-y-auto max-h-[85vh]">
              <div className="mb-8">
                <h3 className="text-2xl font-black text-gray-900 mb-2">What Exactly Will You Get?</h3>
                <p className="text-gray-500 font-medium">A complete holistic breakdown of the value included in this premium tier.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {content.points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm hover:border-green-200 hover:shadow-md transition-all">
                    <div className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800 leading-snug">{point}</span>
                  </div>
                ))}
              </div>
              
              {/* Extra bonus box */}
              <div className="mt-8 bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-200">
                <div className="flex items-center gap-3 font-black text-orange-800 text-lg mb-2">
                  <Gift className="w-6 h-6" /> Free Bonuses Included Today
                </div>
                <p className="text-sm text-orange-900/80 font-medium leading-relaxed">
                  Enroll today and instantly receive our exclusive &quot;Ayurvedic Superfoods Guide&quot; eBook and an exact Diet Chart tailored for your dosha type absolutely FREE.
                </p>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
