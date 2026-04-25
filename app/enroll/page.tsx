"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle2, ShieldCheck, PlayCircle, Leaf, ArrowLeft, ShoppingBag, Star, Info } from "lucide-react";
import { motion } from "motion/react";

function EnrollContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get("type") || "combo"; // 'course' | 'combo'
  const category = searchParams.get("cat") || "Health";

  const isCombo = type === "combo";

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-green-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="flex items-center gap-2 font-bold text-xl text-green-800">
            <Leaf className="w-6 h-6 text-green-600" />
            <span>TryNeo.</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Left Column: Details */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 font-bold text-xs uppercase tracking-wide mb-6">
              <ShieldCheck className="w-4 h-4" /> 100% Ayurvedic & Natural
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              {isCombo ? `The Ultimate ${category} Healing Combo` : `${category} Recovery Masterclass`}
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {isCombo 
                ? "Combine the immediate physical healing of our premium TryNeo products with the deep, root-cause resolution of our Advanced Video Course. This is the fastest, most permanent way to reverse your symptoms naturally."
                : "Learn the exact diet, fasting protocols, and holistic lifestyle hacks to fix your internal microbiome and heal naturally. No chemicals, just ancient Ayurvedic science."}
            </p>

            {isCombo && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-amber-900 flex items-center gap-2 mb-3 text-lg">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> Why choose the Combo?
                </h3>
                <p className="text-amber-800 leading-relaxed text-sm">
                  Applying surface-level products only treats the symptom. Taking the course only takes time to show physical results. <strong>Together, the product delivers immediate physical relief, while the 10-20 video course repairs your internal systems permanently.</strong> They amplify each other.
                </p>
              </div>
            )}

            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-bold text-gray-900">What you get today:</h3>
              
              <div className="flex gap-4 items-start">
                <div className="bg-green-100 p-2 rounded-full shrink-0">
                  <PlayCircle className="w-5 h-5 text-green-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">10-20 Detailed Video Modules</h4>
                  <p className="text-gray-600 text-sm">Step-by-step guidance on diet, stress, and lifestyle fixes.</p>
                </div>
              </div>

              {isCombo && (
                <div className="flex gap-4 items-start">
                  <div className="bg-orange-100 p-2 rounded-full shrink-0">
                    <ShoppingBag className="w-5 h-5 text-orange-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">TryNeo Physical Product Kit</h4>
                    <p className="text-gray-600 text-sm">Targeted Ayurvedic herbs and natural topical solutions sent to your door.</p>
                  </div>
                </div>
              )}

              <div className="flex gap-4 items-start">
                <div className="bg-blue-100 p-2 rounded-full shrink-0">
                  <Info className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Lifetime Access & Community</h4>
                  <p className="text-gray-600 text-sm">Get all future updates and join our healing community.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Checkout */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 sticky top-24">
              <div className="text-center mb-6">
                <span className="text-gray-500 font-semibold line-through text-lg">
                  {isCombo ? "Rs 5,999" : "Rs 3,999"}
                </span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-5xl font-black text-gray-900">Rs {isCombo ? "2999" : "1499"}</span>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                    Save 50%
                  </span>
                </div>
                <p className="text-gray-500 text-sm mt-2">One-time payment. No hidden fees.</p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>Instant access to all {isCombo ? "Combo" : "Course"} materials</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>Interactive Ayurvedic Trackers</span>
                </div>
                {isCombo && (
                  <div className="flex items-center gap-3 text-gray-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>Free Shipping on Physical Kit</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>100% Secure Checkout</span>
                </div>
              </div>

              <button className="w-full bg-green-600 text-white font-black py-5 rounded-2xl text-lg hover:bg-green-700 transition shadow-[0_10px_20px_rgba(21,128,61,0.2)] hover:shadow-[0_10px_30px_rgba(21,128,61,0.3)] active:scale-[0.98]">
                Enroll Now • Rs {isCombo ? "2999" : "1499"}
              </button>
              
              <div className="flex items-center justify-center gap-6 mt-6 opacity-60 mix-blend-luminosity">
                {/* Simulated payment icons */}
                <div className="font-bold text-gray-500 text-sm">UPI</div>
                <div className="font-bold text-gray-500 text-sm">Visa</div>
                <div className="font-bold text-gray-500 text-sm">Mastercard</div>
                <div className="font-bold text-gray-500 text-sm">NetBanking</div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default function EnrollPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-green-600 font-bold">Loading...</div>}>
      <EnrollContent />
    </Suspense>
  );
}
