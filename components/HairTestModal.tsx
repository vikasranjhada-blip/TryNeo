"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Check, Sparkles, PlayCircle, ShoppingBag } from "lucide-react";

interface HairTestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const questions = [
  {
    id: "concern",
    question: "What is your primary hair concern? (Select all that apply)",
    options: ["Severe Hairfall", "Bald Patches / Thinning", "Dandruff & Itchiness", "Premature Graying"],
  },
  {
    id: "scalp",
    question: "How would you describe your scalp? (Select all that apply)",
    options: ["Very Oily", "Dry & Flaky", "Normal", "Sensitive / Redness"],
  },
  {
    id: "fall_amount",
    question: "How much hair do you lose daily?",
    options: ["Normal (50-100 strands)", "Moderate (100-200 strands)", "Severe (Chunks of hair)", "Barely any"],
  },
  {
    id: "stress",
    question: "How would you describe your stress levels and sleep?",
    options: ["Low stress, good sleep", "High stress, poor sleep", "Moderate stress", "Constant anxiety"],
  }
];

export function HairTestModal({ isOpen, onClose }: HairTestModalProps) {
  const [step, setStep] = useState(0);
  // Store an array of selected options for each question
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (questionId: string, option: string) => {
    setAnswers((prev) => {
      const currentAnswers = prev[questionId] || [];
      if (currentAnswers.includes(option)) {
        // Deselect if already selected
        return { ...prev, [questionId]: currentAnswers.filter(a => a !== option) };
      } else {
        // Select
        return { ...prev, [questionId]: [...currentAnswers, option] };
      }
    });
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
      }, 3000); 
    }
  };

  const resetTest = () => {
    setStep(0);
    setAnswers({});
    setIsAnalyzing(false);
    setShowResult(false);
  };

  const handleClose = () => {
    resetTest();
    onClose();
  };

  const generateDiagnosis = () => {
    const concerns = answers["concern"] || [];
    const scalp = answers["scalp"] || [];
    const fall = answers["fall_amount"] || ["a certain amount of hair"];
    const stress = answers["stress"] || ["your current stress levels"];
    
    // Formatting the output so it reads naturally
    const concernText = concerns.length > 0 ? concerns.join(" and ").toLowerCase() : "hair issues";
    const scalpText = scalp.length > 0 ? scalp.join(" and ").toLowerCase() : "unbalanced";
    
    return `Based on your analysis, you are combating ${concernText}, accompanied by a ${scalpText} scalp and losing ${fall[0].toLowerCase()}. This specific pattern, combined with ${stress[0].toLowerCase()}, strongly indicates that your hairfall is driven by a combination of internal nutritional imbalances, hormonal fluctuations, and topical follicle weakness. Treating only the outside will not fix the root cause!`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-green-950/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-green-50/50 shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2 text-green-900">
            <Sparkles className="w-5 h-5 text-green-600" />
            TryNeo Advanced Hair Test
          </h2>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-10 overflow-y-auto w-full">
          {!isAnalyzing && !showResult && (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full"
              >
                <div className="mb-8">
                  <span className="text-sm font-semibold text-green-600 tracking-wider uppercase mb-2 block">
                    Question {step + 1} of {questions.length}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {questions[step].question}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[step].options.map((option, idx) => {
                    const isSelected = (answers[questions[step].id] || []).includes(option);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(questions[step].id, option)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all font-medium flex justify-between items-center group
                          ${isSelected ? 'border-green-500 bg-green-50 text-green-900' : 'border-gray-100 hover:border-green-300 text-gray-700'}
                        `}
                      >
                        {option}
                        <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors
                          ${isSelected ? 'bg-green-500 border-green-500' : 'border-gray-200 group-hover:border-green-400'}`}>
                          {isSelected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100">
                  <div className="w-1/3 h-2 bg-gray-100 rounded-full overflow-hidden flex">
                    <div 
                      className="h-full bg-green-500 transition-all duration-500 ease-out"
                      style={{ width: `${((step) / questions.length) * 100}%` }}
                    />
                  </div>
                  <button 
                    onClick={handleNext} 
                    disabled={!(answers[questions[step].id] && answers[questions[step].id].length > 0)}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {step === questions.length - 1 ? "Analyze Profile" : "Next Option"} <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 border-4 border-green-100 border-t-green-600 rounded-full animate-spin mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Analyzing your complete profile...</h3>
              <p className="text-gray-500">Connecting your lifestyle markers to Ayurvedic principles.</p>
            </div>
          )}

          {showResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <h3 className="text-3xl font-black text-gray-900 mb-4">Your Custom Diagnosis</h3>
              <p className="text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed text-left text-sm md:text-base border-l-4 border-green-500 pl-4 bg-gray-50 p-4 rounded-r-lg">
                <span className="font-bold text-gray-800 block mb-1">Here is what&apos;s happening:</span>
                {generateDiagnosis()}
              </p>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl border border-green-200 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                  <Sparkles className="w-24 h-24 text-green-900" />
                </div>
                
                <div className="p-6 md:p-8 relative z-10">
                  <div className="mb-4">
                    <span className="text-xs font-black bg-green-200 text-green-900 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      TryNeo Holistic Protocol
                    </span>
                  </div>
                  
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">The Inside-Out Healing Combo</h4>
                  <p className="text-gray-700 mb-6 leading-relaxed text-sm md:text-base">
                    To permanently reverse your condition, treating either just the inside or just the outside isn&apos;t enough. You need our comprehensive stack:
                    <br /><br />
                    The <strong>Neo Hair Regrowth Kit</strong> works externally to stimulate dormant follicles, clear scalp build-up, and provide immediate topical nourishment. 
                    However, your results won&apos;t last unless you fix the internal triggers. That&apos;s why pairing the kit with our <strong>Masterclass: Reverse Hairfall (Paid Course)</strong> is essential. It teaches you the exact diet, fasting rules, and stress-relief techniques to balance your hormones from within.
                    <br /><br />
                    <strong>Used together, they deliver faster, more permanent natural results.</strong>
                  </p>

                  <div className="flex flex-col gap-3 mt-6">
                    <button className="w-full bg-green-600 text-white font-bold py-4 px-6 rounded-xl hover:bg-green-700 transition shadow-md shadow-green-200 flex justify-center items-center gap-2">
                      <ShoppingBag className="w-5 h-5" />
                      Get the Neo HairKit 
                    </button>
                    <button className="w-full bg-white border-2 border-amber-500 text-amber-700 font-bold py-4 px-6 rounded-xl hover:bg-amber-50 transition shadow-sm flex justify-center items-center gap-2">
                      <PlayCircle className="w-5 h-5" />
                      Enroll in the Video Masterclass (Paid)
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
