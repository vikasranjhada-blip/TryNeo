"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Check, Sparkles, PlayCircle, ShoppingBag, FolderOpen, Droplets, Smile, Activity, Scissors, ArrowLeft, HeartPulse, Brain, Battery, Flame, Eye, Stethoscope, ClipboardList, Leaf, ShieldCheck, AlertCircle, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export interface UniversalTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnroll?: (category: "hair" | "skin") => void;
}

const testData: Record<string, any> = {
  hair: {
    id: "hair", title: "Hair Test", desc: "Scan scalp & follicle health", icon: <Scissors className="text-amber-600" />, bg: "bg-amber-100",
    questions: [
      { id: "h1", q: "How much hair do you lose daily?\n(आप रोज़ाना कितने बाल झड़ते हैं?)", options: ["Normal (0-50)\n(सामान्य)", "Moderate (50-100)\n(मध्यम)", "Heavy (100-200)\n(बहुत ज़्यादा)", "Losing in chunks\n(गुच्छों में टूटना)"] },
      { id: "h2", q: "How would you describe your scalp?\n(आपका स्कैल्प कैसा है?)", options: ["Oily & greasy\n(तैलीय)", "Dry & flaky\n(सूखा और रूसी)", "Itchy & red\n(खुजली और लाल)", "Normal but thinning\n(सामान्य लेकिन पतले बाल)"] },
      { id: "h3", q: "What is your hair pattern doing?\n(बालों के झड़ने का पैटर्न क्या है?)", options: ["Receding hairline\n(पीछे हटती हेयरलाइन)", "Widening part\n(मांग चौड़ी होना)", "General overall thinning\n(पूरे सिर से बाल कम होना)", "Premature graying\n(समय से पहले सफेद बाल)"] },
      { id: "h4", q: "How is your current stress level?\n(आपका तनाव स्तर कैसा है?)", options: ["Low, I'm chilled\n(कम)", "Moderate, some bad days\n(मध्यम)", "High, often overwhelmed\n(उच्च)", "Severe anxiety\n(गंभीर चिंता)"] },
      { id: "h5", q: "How's your sleep quality?\n(आपकी नींद कैसी है?)", options: ["8 hours deep sleep\n(8 घंटे गहरी नींद)", "Tossing and turning\n(करवटें बदलना)", "Insomnia / awake late\n(अनिद्रा)", "Wake up tired\n(थक कर उठना)"] }
    ]
  },
  skin: {
    id: "skin", title: "Test Pimple/Acne", desc: "Acne, aging & glow check", icon: <Droplets className="text-pink-600" />, bg: "bg-pink-100",
    questions: [
      { id: "s1", q: "What is your primary skin concern?\n(आपकी त्वचा की मुख्य समस्या क्या है?)", options: ["Acne & Breakouts\n(मुंहासे)", "Dark spots & Pigmentation\n(काले धब्बे)", "Fine lines & Aging\n(झुर्रियां)", "Dull & lifeless skin\n(फीकी त्वचा)"] },
      { id: "s2", q: "How often do you break out?\n(मुंहासे कितनी बार होते हैं?)", options: ["Almost daily\n(रोज़)", "Hormonal / monthly\n(महीने में)", "Rarely\n(शायद ही कभी)", "Never\n(कभी नहीं)"] },
      { id: "s3", q: "Describe your skin's texture:\n(त्वचा की बनावट कैसी है?)", options: ["Extremely Oily\n(बहुत तैलीय)", "Dry & stretched\n(सूखी)", "Combination\n(मिश्रित)", "Sensitive to everything\n(संवेदनशील)"] },
      { id: "s4", q: "How is your daily water intake?\n(पानी कितना पीते हैं?)", options: ["Less than 1 Litre\n(1 लीटर से कम)", "1-2 Litres\n(1-2 लीटर)", "3+ Litres\n(3+ लीटर)", "I only drink coffee\n(सिर्फ कॉफी)"] },
      { id: "s5", q: "How is your digestion?\n(पाचन कैसा है?)", options: ["Perfect\n(उत्तम)", "Bloated often\n(पेट फूलना)", "Constipated\n(कब्ज)", "Acidity/Reflux\n(एसिडिटी)"] }
    ]
  },
  teeth: {
    id: "teeth", title: "Teeth Diagnosis", desc: "Check enamel & gums", icon: <Smile className="text-blue-600" />, bg: "bg-blue-100",
    questions: [
      { id: "t1", q: "Do your gums bleed when brushing?\n(क्या ब्रश करते समय मसूड़ों से खून आता है?)", options: ["Never\n(कभी नहीं)", "Sometimes\n(कभी-कभी)", "Almost always\n(हमेशा)", "They are swollen/red\n(वे सूजे हुए हैं)"] },
      { id: "t2", q: "Do you have sensitivity to hot/cold?\n(क्या आपको गर्म/ठंडा लगता है?)", options: ["No\n(नहीं)", "A little bit\n(थोड़ा बहुत)", "Sharp pain instantly\n(तेज दर्द)", "Only with sweets\n(सिर्फ मीठे के साथ)"] },
      { id: "t3", q: "What about discoloration?\n(दांतों के रंग के बारे में?)", options: ["Perfectly white\n(सफेद)", "Slightly yellow\n(हल्के पीले)", "Heavy stains (tea/coffee)\n(गहरे धब्बे)", "Black spots appearing\n(काले धब्बे)"] },
      { id: "t4", q: "How often do you have bad breath?\n(सांसों की दुर्गंध कितनी बार आती है?)", options: ["Never\n(कभी नहीं)", "Only morning\n(सिर्फ सुबह)", "Throughout the day\n(पूरा दिन)", "After normal meals\n(खाने के बाद)"] },
      { id: "t5", q: "What is your brushing routine?\n(आपका ब्रश करने का रूटीन?)", options: ["Twice a day + floss\n(दिन में दो बार)", "Once a day\n(दिन में एक बार)", "Irregular\n(अनियमित)", "Using harsh chemicals\n(कठोर रसायनों का उपयोग)"] }
    ]
  },
  gut: {
    id: "gut", title: "Gut Health Checkup", desc: "Bloating, acidity & microbiome", icon: <Activity className="text-green-600" />, bg: "bg-green-100",
    questions: [
      { id: "g1", q: "How often do you feel bloated?\n(पेट कितनी बार फूलता है?)", options: ["Never\n(कभी नहीं)", "After specific meals\n(कुछ खाने के बाद)", "Every evening\n(हर शाम)", "Constantly swollen\n(हमेशा)"] },
      { id: "g2", q: "Do you suffer from Acid Reflux?\n(क्या आपको एसिड रिफ्लक्स है?)", options: ["No\n(नहीं)", "Occasionally\n(कभी-कभी)", "Daily heartburn\n(रोज़ सीने में जलन)", "Need meds to sleep\n(दवा चाहिए)"] },
      { id: "g3", q: "How are your bowel movements?\n(मल त्याग कैसा है?)", options: ["1-2 times daily, smooth\n(नियमित)", "Irregular / skipping days\n(अनियमित)", "Hard & painful\n(कठोर)", "Too frequent / loose\n(अक्सर / पतले)"] },
      { id: "g4", q: "Do you have random food intolerances?\n(क्या खाने से समस्या होती है?)", options: ["I can eat anything\n(सब खा सकता हूँ)", "Dairy/Gluten hurts me\n(डेयरी/ग्लूटेन)", "Everything causes gas\n(सबसे गैस होती है)", "It varies wildly\n(बदलता रहता है)"] },
      { id: "g5", q: "Energy levels after eating?\n(खाने के बाद ऊर्जा?)", options: ["Energized\n(ऊर्जावान)", "Slightly sleepy\n(थोड़ी नींद)", "Food coma / crash\n(थकान महसूस होना)", "Nauseous\n(मितली)"] }
    ]
  },
  digestion: {
    id: "digestion", title: "Diagnose your Digestion", desc: "Metabolism & meal breakdown", icon: <Flame className="text-red-600" />, bg: "bg-red-100",
    questions: [
      { id: "d1", q: "How fast is your metabolism?\n(मेटाबॉलिज्म कितना तेज़ है?)", options: ["Fast, I digest quickly\n(तेज़)", "Slow, food sits heavy\n(धीमा)", "Extremely slow\n(बहुत धीमा)", "Unpredictable\n(अनिश्चित)"] },
      { id: "d2", q: "Do you experience nausea post-meals?\n(क्या खाने के बाद मितली आती है?)", options: ["Never\n(कभी नहीं)", "Rarely\n(कम)", "Frequently\n(अक्सर)", "Almost always\n(हमेशा)"] },
      { id: "d3", q: "How is your appetite?\n(आपकी भूख कैसी है?)", options: ["Healthy & regular\n(नियमित)", "Always grazing/hungry\n(हमेशा भूख)", "No appetite at all\n(भूख नहीं)", "Emotional eating only\n(भावनाओं में खाना)"] },
      { id: "d4", q: "Frequency of excessive gas or belching?\n(गैस या डकार कितनी बार?)", options: ["Normal\n(सामान्य)", "Occasional\n(कभी-कभी)", "Severe and embarrassing\n(गंभीर)", "Painfully trapped gas\n(दर्दनाक गैस)"] },
      { id: "d5", q: "How do you chew your food?\n(खाना कैसे चबाते हैं?)", options: ["Very slowly\n(बहुत धीरे)", "Moderate pace\n(मध्यम)", "I rush and swallow\n(जल्दी निगलना)", "In front of screens\n(स्क्रीन के सामने)"] }
    ]
  },
  bodyDetox: {
    id: "bodyDetox", title: "Body Detox Rules", desc: "Toxin & liver health check", icon: <Battery className="text-teal-600" />, bg: "bg-teal-100",
    questions: [
      { id: "bd1", q: "How often do you feel unexplained fatigue?\n(बिना कारण थकान कितनी बार होती है?)", options: ["Never\n(कभी नहीं)", "Mid-day slumps\n(दोपहर में)", "Wake up tired\n(उठते ही)", "Exhausted 24/7\n(हमेशा थके हुए)"] },
      { id: "bd2", q: "Do you experience 'Brain Fog'?\n(क्या दिमाग में धुंधलापन लगता है?)", options: ["Clear mind\n(स्पष्ट)", "Sometimes forgetful\n(भूलने की आदत)", "Often lose focus\n(ध्यान भटकना)", "Can't concentrate at all\n(बिल्कुल ध्यान नहीं)"] },
      { id: "bd3", q: "How is your body odor?\n(शरीर की गंध कैसी है?)", options: ["Normal/None\n(सामान्य)", "Mildly sweaty\n(हल्का पसीना)", "Strong despite shower\n(नहाने के बाद भी तेज़)", "Acidic/Pungent\n(तीखी)"] },
      { id: "bd4", q: "Do you have random joint or muscle aches?\n(जोड़ों या मांसपेशियों में दर्द?)", options: ["No\n(नहीं)", "After workouts only\n(वर्कआउट के बाद)", "Random daily aches\n(रोज़मर्रा के दर्द)", "Chronic stiffness\n(लगातार अकड़न)"] },
      { id: "bd5", q: "What is your main craving?\n(क्रेविंग किस चीज़ की होती है?)", options: ["Fruits/Water\n(फल/पानी)", "Salty snacks\n(नमकीन)", "Heavy sugar/carbs\n(चीनी/कार्ब्स)", "Caffeine/Energy drinks\n(कैफीन)"] }
    ]
  },
  fasting: {
    id: "fasting", title: "Test Fasting Capacity", desc: "Metabolic flexibility & insulin", icon: <Eye className="text-cyan-600" />, bg: "bg-cyan-100",
    questions: [
      { id: "f1", q: "What's the longest you've comfortably fasted?\n(आपने सबसे लंबा उपवास कितना किया है?)", options: ["Never tried\n(कभी नहीं)", "12 hours (overnight)\n(12 घंटे)", "16 hours\n(16 घंटे)", "24+ hours\n(24+ घंटे)"] },
      { id: "f2", q: "How do you feel when you miss a meal?\n(खाना छोड़ने पर कैसा लगता है?)", options: ["Totally fine\n(बिल्कुल ठीक)", "A bit hungry\n(थोड़ी भूख)", "Irritable/Hangry\n(गुस्सा)", "Dizzy and shaking\n(चक्कर आना)"] },
      { id: "f3", q: "When do you eat your last meal?\n(आखरी खाना कब खाते हैं?)", options: ["Before 7 PM\n(शाम 7 बजे से पहले)", "Around 8-9 PM\n(8-9 बजे के आसपास)", "Right before bed\n(सोने से पहले)", "Midnight snacks\n(आधी रात को)"] },
      { id: "f4", q: "How reliant are you on caffeine?\n(कैफीन पर कितनी निर्भरता है?)", options: ["Zero\n(शून्य)", "1 cup a day\n(रोज़ 1 कप)", "2-3 cups\n(2-3 कप)", "Survive on it\n(इसी पर निर्भर)"] },
      { id: "f5", q: "When is your energy highest?\n(आपकी ऊर्जा सबसे अधिक कब होती है?)", options: ["Morning\n(सुबह)", "After meals\n(खाने के बाद)", "Late at night\n(देर रात)", "It randomly spikes\n(कभी भी)"] }
    ]
  },
  stress: {
    id: "stress", title: "Test Your Stress Level", desc: "Cortisol & nervous system", icon: <Brain className="text-indigo-600" />, bg: "bg-indigo-100",
    questions: [
      { id: "st1", q: "How often do you feel overwhelmed?\n(दबाव कितनी बार महसूस होता है?)", options: ["Rarely\n(कम)", "Weekly basis\n(हफ्ते में)", "Almost daily\n(लगभग रोज़)", "Constantly drowning\n(हमेशा परेशान)"] },
      { id: "st2", q: "What physical signs do you notice?\n(क्या शारीरिक लक्षण दिखते हैं?)", options: ["None\n(कुछ नहीं)", "Headaches\n(सिरदर्द)", "Jaw clenching/Muscle knots\n(जकड़न)", "Heart palpitations\n(धड़कन तेज़ होना)"] },
      { id: "st3", q: "Can you easily relax and unwind?\n(क्या आप आसानी से आराम कर पाते हैं?)", options: ["Yes, naturally\n(हाँ, प्राकृतिक रूप से)", "Takes some effort\n(थोड़ी कोशिश)", "Only with scrolling/TV\n(टीवी/फोन के साथ)", "My brain never turns off\n(दिमाग शांत नहीं होता)"] },
      { id: "st4", q: "How does stress affect your eating?\n(तनाव से खाने पर क्या असर पड़ता है?)", options: ["No change\n(कोई असर नहीं)", "I under-eat\n(कम खाता हूँ)", "I binge eat junk\n(ज़्यादा जंक फूड)", "Severe nausea\n(मितली)"] },
      { id: "st5", q: "How is your work-life balance?\n(काम और जीवन में संतुलन?)", options: ["Great boundaries\n(अच्छा)", "Slipping lately\n(बिगड़ रहा है)", "Working all hours\n(हर समय काम)", "What is balance?\n(संतुलन क्या है?)"] }
    ]
  },
  depression: {
    id: "depression", title: "Test Depression Level", desc: "Mental wellbeing & lethargy check", icon: <HeartPulse className="text-purple-600" />, bg: "bg-purple-100",
    questions: [
      { id: "dp1", q: "Interest in daily hobbies/activities?\n(रोज़मर्रा के काम में दिलचस्पी?)", options: ["Very interested\n(बहुत)", "Some days are okay\n(कुछ दिन ठीक)", "Losing interest\n(रुचि खोना)", "Nothing brings joy\n(कुछ भी खुशी नहीं देता)"] },
      { id: "dp2", q: "How often do you feel a lingering sadness?\n(उदासी कितनी बार महसूस होती है?)", options: ["Rarely\n(कम)", "A few times a week\n(हफ्ते में कुछ बार)", "Most days\n(अधिकतर दिन)", "Every single day\n(हर रोज़)"] },
      { id: "dp3", q: "Have you noticed changes in weight/appetite?\n(वजन/भूख में बदलाव?)", options: ["Stable\n(स्थिर)", "Slight changes\n(हल्का बदलाव)", "Gaining weight rapidly\n(तेज़ी से वज़न बढ़ना)", "Losing weight rapidly\n(तेज़ी से वज़न कम होना)"] },
      { id: "dp4", q: "How would you describe your physical energy?\n(शारीरिक ऊर्जा कैसी है?)", options: ["High\n(अधिक)", "Normal\n(सामान्य)", "Sluggish and heavy\n(सुस्त)", "Restless and fidgety\n(बेचैन)"] },
      { id: "dp5", q: "How is your focus?\n(फोकस कैसा है?)", options: ["Sharp\n(तेज़)", "Easily distracted\n(आसानी से भटकना)", "Hard to make decisions\n(निर्णय लेना कठिन)", "Brain is completely blank\n(दिमाग खाली लगता है)"] }
    ]
  },
  bodyTest: {
    id: "bodyTest", title: "Full Body Test", desc: "Comprehensive 10-point health check", icon: <Stethoscope className="text-emerald-600" />, bg: "bg-emerald-100",
    questions: [
      { id: "b1", q: "Overall energy level upon waking?\n(जागने पर ऊर्जा का स्तर?)", options: ["Ready to go\n(तैयार)", "Need 10 mins\n(10 मिनट चाहिए)", "Need coffee instantly\n(कॉफी चाहिए)", "Exhausted\n(थका हुआ)"] },
      { id: "b2", q: "How often do you catch a cold/flu?\n(सर्दी-जुकाम कितनी बार?)", options: ["Rarely\n(कम)", "2-3 times a year\n(2-3 बार)", "Every season change\n(मौसम बदलाव पर)", "Always sickly\n(हमेशा बीमार)"] },
      { id: "b3", q: "Physical stamina? (e.g., stairs)\n(शारीरिक सहनशक्ति?)", options: ["Easy\n(आसान)", "Slightly out of breath\n(सांस फूलना)", "Very difficult\n(बहुत कठिन)", "Impossible without breaks\n(ब्रेक के बिना असंभव)"] },
      { id: "b4", q: "How fast do you recover after physical exertion?\n(थकान के बाद आराम में कितना समय?)", options: ["Next day\n(अगले दिन)", "2-3 days\n(2-3 दिन)", "Stay sore for a week\n(एक हफ्ते तक दर्द)", "I don't exercise\n(व्यायाम नहीं करता)"] },
      { id: "b5", q: "Daily pure water intake?\n(रोज़ाना पानी?)", options: ["3+ Liters\n(3+ लीटर)", "2 Liters\n(2 लीटर)", "1 Liter\n(1 लीटर)", "Mostly soda/coffee\n(सिर्फ सोडा/कॉफी)"] },
      { id: "b6", q: "How often do you eat raw vegetables/fruits?\n(कच्ची सब्ज़ी/फल कितनी बार?)", options: ["Every meal\n(हर खाने में)", "Once a day\n(रोज़ एक बार)", "Few times a week\n(हफ्ते में कुछ बार)", "Almost never\n(कभी नहीं)"] },
      { id: "b7", q: "Average sleep duration per night?\n(नींद की अवधि?)", options: ["7-9 hours\n(7-9 घंटे)", "6 hours\n(6 घंटे)", "5 hours or less\n(5 घंटे से कम)", "Over 10 hours\n(10 घंटे से ज़्यादा)"] },
      { id: "b8", q: "Do you experience back pain or bad posture?\n(कमर दर्द या खराब मुद्रा?)", options: ["Never\n(कभी नहीं)", "Occasionally\n(कभी-कभी)", "Daily issue\n(रोज़ की समस्या)", "Severe chronic pain\n(गंभीर दर्द)"] },
      { id: "b9", q: "How stable is your mood throughout the day?\n(मूड कितना स्थिर है?)", options: ["Very stable\n(स्थिर)", "A few dips\n(कुछ उतार-चढ़ाव)", "Moody and irritable\n(चिड़चिड़ापन)", "Extreme highs and lows\n(गंभीर बदलाव)"] },
      { id: "b10", q: "Do you rely on supplements/medicines daily?\n(दवाओं पर निर्भरता?)", options: ["No\n(नहीं)", "Just vitamins\n(विटामिन)", "A few meds\n(कुछ दवाएं)", "Heavy reliance\n(अधिक निर्भरता)"] }
    ]
}
};

const getSpecificProblemAndRootCause = (catId: string) => {
  const data: Record<string, { problem: string, problemHi: string, rootCause: string, rootCauseHi: string }> = {
    hair: {
       problem: "Premature Follicle Miniaturization & Excessive Shedding",
       problemHi: "(बालों की जड़ों का लगातार सिकुड़ना और अत्यधिक झड़ना)",
       rootCause: "Elevated DHT levels combined with poor scalp micro-circulation and systemic nutritional deficiency.",
       rootCauseHi: "(बढ़ा हुआ DHT हार्मोन, सिर में खराब रक्त संचार और शरीर में गहरा पोषण अभाव।)"
    },
    skin: {
       problem: "Active Acne Exacerbation & Compromised Skin Barrier",
       problemHi: "(लगातार मुंहासे आना और त्वचा की सुरक्षा परत का टूटना)",
       rootCause: "Excess sebum oxidization interacting with trapped bacteria and internal hormonal spikes.",
       rootCauseHi: "(संक्रमित बैक्टीरिया, अत्यधिक तेल उत्पादन और शरीर के अंदर हार्मोन का अनियंत्रित होना।)"
    },
    teeth: {
       problem: "Oral Dysbiosis, Acidic Environment & Gum Recession",
       problemHi: "(मुंह का अम्लीय होना और मसूड़ों का कमज़ोर होकर सिकुड़ना)",
       rootCause: "Imbalanced oral microbiome leading to rapid enamel demineralization and chronic gingival inflammation.",
       rootCauseHi: "(मुंह के बैक्टीरिया का असंतुलन जिससे इनेमल नष्ट हो रहा है और मसूड़ों में सूजन आ रही है।)"
    },
    gut: {
       problem: "Chronic Dysbiosis & Intestinal Inflammation",
       problemHi: "(आंतों में सूजन और खराब बैक्टीरिया का अत्यधिक बढ़ना)",
       rootCause: "Overgrowth of pathogenic bacteria and yeast, breaking down the protective intestinal lining.",
       rootCauseHi: "(हानिकारक बैक्टीरिया और यीस्ट का बढ़ना जो आंतों की सुरक्षा परत को नष्ट कर रहा है।)"
    },
    digestion: {
       problem: "Suppressed Gastric Fire (Manda Agni) & Delayed Emptying",
       problemHi: "(कमज़ोर पाचन अग्नि और भोजन का पेट में सड़ना)",
       rootCause: "Inadequate stomach acid and enzyme production leading to food fermentation instead of proper digestion.",
       rootCauseHi: "(पेट में पर्याप्त एसिड और एन्जाइम न बनना जिससे खाना पचने के बजाय गैस और एसिडिटी बनाता है।)"
    },
    bodyDetox: {
       problem: "Systemic Toxic Overload (High Ama Accumulation)",
       problemHi: "(शरीर में अत्यधिक विषैले तत्वों (आम) का भारी जमाव)",
       rootCause: "A sluggish liver and overwhelmed lymphatic system failing to filter out deep metabolic waste.",
       rootCauseHi: "(सुस्त लिवर और लसीका तंत्र का कमज़ोर होना, जो शरीर के ज़हर को बाहर नहीं निकाल पा रहे हैं।)"
    },
    fasting: {
       problem: "Severe Insulin Resistance & Metabolic Inflexibility",
       problemHi: "(गंभीर इंसुलिन प्रतिरोध और कमज़ोर मेटाबॉलिज्म)",
       rootCause: "Prolonged exposure to frequent glucose/sugar spikes, causing cells to reject insulin and stop fat-burning.",
       rootCauseHi: "(लगातार शुगर बढ़ने से कोशिकाओं का इंसुलिन को नकारना और शरीर का फैट बर्न करना बंद कर देना।)"
    },
    stress: {
       problem: "Sympathetic Nervous System Dominance (Adrenal Fatigue)",
       problemHi: "(अत्यधिक नर्वस सिस्टम का दबाव और दिमागी थकान)",
       rootCause: "Chronically elevated cortisol causing constant systemic inflammation and adrenal burnout.",
       rootCauseHi: "(लगातार बढ़ा हुआ कोर्टिसोल हार्मोन जो शरीर में हमेशा सूजन और मानसिक तनाव पैदा कर रहा है।)"
    },
    depression: {
       problem: "Neurotransmitter Depletion & Deep Energetic Blockage",
       problemHi: "(हार्मोनल रसायनों की कमी और शरीर की ऊर्जा का पूरी तरह रुक जाना)",
       rootCause: "Chronic systemic stress depleting serotonin/dopamine precursors alongside severe energetic stagnation.",
       rootCauseHi: "(लंबे तनाव से ख़ुशी के हार्मोन का ख़त्म होना और शरीर में जीवन-ऊर्जा की भारी कमी।)"
    },
    bodyTest: {
       problem: "Multi-Systemic Breakdown & Vitality Loss",
       problemHi: "(कई शारीरिक तंत्रों का एक साथ कमज़ोर होना और शक्ति का घटना)",
       rootCause: "A domino effect of gut dysbiosis, chronic hormonal imbalance, and deep systemic inflammation shutting down optimal bodily functions.",
       rootCauseHi: "(खराब आंतों, हार्मोनल असंतुलन और शरीर की अंदरूनी सूजन का चक्र जो शरीर को धीरे-धीरे अंदर से खोखला कर रहा है।)"
    }
  };
  return data[catId] || data.bodyTest;
};

const getAnalysisForCategory = (catId: string) => {
  const data: Record<string, any> = {
    hair: [
      { title: "Follicle Dormancy & Weak Roots", desc: "Your scalp shows signs of severe nutrient deficiency and DHT imbalance, causing roots to shrink and shed prematurely.", hindi: "(आपके स्कैल्प में पोषण की कमी है, जिससे बालों की जड़ें सिकुड़ कर कमज़ोर हो रही हैं।)" },
      { title: "Future Risk & Progression", desc: "Without root-correction, this will lead to permanent follicular death, widening part lines, and visible bald patches.", hindi: "(अगर इसे अभी नहीं रोका गया, तो यह स्थिति स्थायी गंजेपन और बालों के पतले होने का कारण बनेगी।)" }
    ],
    skin: [
      { title: "Toxicity & Barrier Damage", desc: "Your skin barrier is deeply compromised, leading to excess trapped toxins, sebum overproduction, and bacterial outbreaks.", hindi: "(आपकी त्वचा की बाहरी परत कमज़ोर हो चुकी है, जिससे अंदर के विषाक्त पदार्थ मुंहासे और दाग पैदा कर रहे हैं।)" },
      { title: "Future Risk & Progression", desc: "Relying on topical creams alone will result in permanent pitted scarring, deep cystic breakouts, and rapid premature aging.", hindi: "(केवल बाहरी क्रीम लगाने से यह गहरे गड्ढों, स्थायी दागों और समय से पहले झुर्रियों में बदल जाएगा।)" }
    ],
    teeth: [
      { title: "Enamel Erosion & Gum Inflammation", desc: "Your oral microbiome is highly acidic, degrading your protective enamel and causing active inflammation in the gum line.", hindi: "(आपके मुँह का वातावरण अम्लीय हो गया है, जो इनेमल को नष्ट कर रहा है और मसूड़ों में सूजन पैदा कर रहा है।)" },
      { title: "Future Risk & Progression", desc: "Unchecked, this progresses to severe gingivitis, permanent tooth sensitivity, nerve decay, and eventual tooth loss.", hindi: "(इसे नज़रअंदाज़ करने पर दाँतों में हमेशा के लिए झुनझुनाहट, नसों का सड़ना और दाँतों का टूटना शुरू हो सकता है।)" }
    ],
    gut: [
      { title: "Severe Microbiome Imbalance", desc: "Your gut flora is out of sync, leading to poor nutrient absorption, chronic gas buildup, and an inflamed digestive tract.", hindi: "(आपकी आंतों के अच्छे बैक्टीरिया कम हो गए हैं, जिससे गैस बन रही है और खाने का सही पोषण नहीं मिल रहा है।)" },
      { title: "Future Risk & Progression", desc: "This will evolve into Leaky Gut Syndrome, severe autoimmune responses, chronic lethargy, and rigid food intolerances.", hindi: "(यह आगे चलकर लीकी गट सिंड्रोम, गंभीर कमज़ोरी और कई बीमारियों का रूप ले सकता है।)" }
    ],
    digestion: [
      { title: "Sluggish Metabolic Fire (Agni)", desc: "Your digestive engine is running inefficiently. Food is sitting too long in your stomach, rotting instead of digesting.", hindi: "(आपकी पाचन अग्नि बहुत धीमी है। भोजन पचने के बजाय पेट में सड़ रहा है और गैस बना रहा है।)" },
      { title: "Future Risk & Progression", desc: "This creates deep toxic buildup (Ama), leading to sudden weight gain, severe acid reflux, and chronic bowel blockages.", hindi: "(इस विषैले जमाव के कारण तेज़ी से वज़न बढ़ना, भयंकर एसिडिटी और कब्ज़ जैसी ठोस बीमारियाँ होंगी।)" }
    ],
    bodyDetox: [
      { title: "High Systemic Toxicity (Ama)", desc: "Your liver and cellular detox pathways are completely overloaded, trapping metabolic waste deep inside your fat cells and tissues.", hindi: "(आपका लिवर ओवरलोड हो चुका है और शरीर के अंदरूनी हिस्सों में ज़हरीले तत्व जमा हो गए हैं।)" },
      { title: "Future Risk & Progression", desc: "This toxic burden leads to complete hormonal chaos, chronic widespread pain, severe brain fog, and chronic disease.", hindi: "(इस ज़हर के जमाव से हार्मोन्स का बिगड़ना, जोड़ों में दर्द और गंभीर लंबी बीमारियाँ पैदा होंगी।)" }
    ],
    fasting: [
      { title: "Metabolic Inflexibility & Insulin Resistance", desc: "Your body has lost the ability to burn fat for fuel. You are heavily dependent on frequent glucose spikes to survive.", hindi: "(आपका शरीर फैट को ऊर्जा में नहीं बदल पा रहा है। आप पूरी तरह से शुगर पर निर्भर हो चुके हैं।)" },
      { title: "Future Risk & Progression", desc: "Chronically high insulin prevents cellular repair, accelerating aging, driving pre-diabetes, and making fat loss impossible.", hindi: "(बढ़ा हुआ इंसुलिन शरीर की मरम्मत रोकता है, जिससे बुढ़ापा जल्दी आता है और फैट कम करना असंभव हो जाता है।)" }
    ],
    stress: [
      { title: "Chronic Cortisol Overload", desc: "Your nervous system is stuck in an endless 'fight or flight' loop. High cortisol is actively breaking down muscle and connective tissues.", hindi: "(आपका तंत्रिका तंत्र हमेशा 'अलर्ट' मोड में फंसा है। ज्यादा तनाव आपके शरीर को अंदर ही अंदर तोड़ रहा है।)" },
      { title: "Future Risk & Progression", desc: "Prolonged high stress leads to adrenal burnout, severe sleep disruption, extreme anxiety attacks, and weakened immunity.", hindi: "(लंबे समय तक रहने वाला यह तनाव आपकी नींद, रोग प्रतिरोधक क्षमता और मानसिक शांति को पूरी तरह खत्म कर देगा।)" }
    ],
    depression: [
      { title: "Neurochemical & Energetic Depletion", desc: "Your central nervous system is heavily depleted. Lack of vitality and deep cellular exhaustion are causing a severe mood drop.", hindi: "(आपके शरीर की ऊर्जा और तंत्रिका तंत्र पूरी तरह से खाली हो चुके हैं, जिसके कारण गहरी उदासी और मानसिक थकान है।)" },
      { title: "Future Risk & Progression", desc: "Left untreated, this apathy hardens into severe clinical depression, complete isolation, and total physical breakdown.", hindi: "(अगर इसे यूं ही छोड़ दिया गया, तो यह गंभीर डिप्रेशन, अकेलेपन और शारीरिक टूटन में बदल जाएगा।)" }
    ],
    bodyTest: [
      { title: "Multi-System Imbalance", desc: "The test indicates multiple overlapping failures across your digestive, immune, and nervous systems. Your vital energy is dangerously low.", hindi: "(परीक्षण में पाचन, प्रतिरक्षा और तंत्रिका तंत्र में एक साथ गंभीर कमियाँ दिखाई दे रही हैं। आपकी ऊर्जा का स्तर खतरनाक रूप से कम है।)" },
      { title: "Future Risk & Progression", desc: "This compound effect drastically accelerates global aging, creates a fertile ground for autoimmune diseases, and leads to chronic unfixable pain.", hindi: "(इन सबके एक साथ मिलने से बुढ़ापा बहुत तेज़ी से आएगा, बीमारियां जड़ पकड़ लेंगी, और दर्द का स्थायी चक्र शुरू हो जाएगा।)" }
    ]
  };
  return data[catId] || data.bodyTest;
};

export function UniversalTestModal({ isOpen, onClose, onOpenEnroll }: UniversalTestModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"test" | "products">("test");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [askTreatment, setAskTreatment] = useState(false);

  const currentTestData = selectedCategory ? testData[selectedCategory] : null;

  const handleOptionClick = (questionId: string, option: string) => {
    setAnswers((prev) => {
      const current = prev[questionId] || [];
      if (current.includes(option)) {
        return { ...prev, [questionId]: current.filter((o) => o !== option) };
      } else {
        return { ...prev, [questionId]: [...current, option] };
      }
    });
  };

  const handleNext = () => {
    if (!currentTestData) return;
    if (step < currentTestData.questions.length - 1) {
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
    setSelectedCategory(null);
    setStep(0);
    setAnswers({});
    setIsAnalyzing(false);
    setShowResult(false);
    setAskTreatment(false);
  };

  const handleClose = () => {
    resetTest();
    onClose();
  };

  const proceedToEnroll = (type: "course" | "combo") => {
    onClose();
    // Use part of the title as a cleaner URL param
    const cleanCat = currentTestData?.title?.split('\\n')[0] || "Health";
    router.push(`/enroll?type=${type}&cat=${encodeURIComponent(cleanCat)}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-stone-950/80 backdrop-blur-md"
        onClick={handleClose}
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="flex justify-between items-center px-6 pt-4 pb-0 border-b border-gray-100 bg-stone-900 shrink-0 text-white">
          <div className="flex items-center gap-6 overflow-x-auto w-full mr-4 no-scrollbar">
            {selectedCategory && !showResult && !isAnalyzing && activeTab === "test" && (
              <button 
                onClick={() => { setStep(0); setAnswers({}); setSelectedCategory(null); setAskTreatment(false); }}
                className="p-1.5 hover:bg-stone-800 rounded-lg flex items-center gap-1 transition text-stone-300 hover:text-white shrink-0 mb-4"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            
            <button 
              onClick={() => setActiveTab("test")}
              className={`pb-4 transition-colors relative whitespace-nowrap font-bold flex items-center gap-2 ${activeTab === "test" ? "text-green-400" : "text-stone-400 hover:text-stone-200"}`}
            >
              <ClipboardList className={`w-5 h-5 ${activeTab === "test" ? "text-green-500" : ""}`} /> Free Test
              {activeTab === "test" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-500 rounded-t-full" />}
            </button>

            <button 
              onClick={() => setActiveTab("products")}
              className={`pb-4 transition-colors relative whitespace-nowrap font-bold flex items-center gap-2 ${activeTab === "products" ? "text-green-400" : "text-stone-400 hover:text-stone-200"}`}
            >
              <ShoppingBag className={`w-5 h-5 ${activeTab === "products" ? "text-green-500" : ""}`} /> Recommended Products
              {activeTab === "products" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-500 rounded-t-full" />}
            </button>
          </div>
          <button
            onClick={handleClose}
            className="p-2 mb-4 hover:bg-stone-800 text-stone-400 hover:text-white rounded-full transition-colors shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto w-full p-6 md:p-8">
          {activeTab === "test" && (
            <>
              {/* FOLDER SELECTION VIEW */}
              {!selectedCategory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-full"
            >
              <div className="text-center mb-10">
                <h3 className="text-3xl font-black text-gray-900 mb-3">Select a Diagnostic Test <span className="font-hindi font-medium tracking-wide">(निदान परिक्षण चुनें)</span></h3>
                <p className="text-gray-500">Pick a folder to start your in-depth holistic health analysis.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 text-left md:grid-cols-3 gap-4">
                {Object.values(testData).map((cat: any) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className="p-4 border-2 border-gray-100 rounded-2xl flex flex-col items-start gap-4 hover:border-green-500 hover:shadow-lg transition-all bg-white group h-full"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.bg} transition-colors`}>
                      {React.cloneElement(cat.icon, { className: "w-6 h-6" })}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 group-hover:text-green-700 transition-colors whitespace-pre-line">{cat.title}</h4>
                      <p className="text-xs text-gray-500 leading-snug mt-2">{cat.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* QUESTIONS VIEW */}
          {selectedCategory && !isAnalyzing && !showResult && currentTestData && (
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
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`p-2 rounded-lg ${currentTestData.bg}`}>
                      {React.cloneElement(currentTestData.icon, { className: "w-6 h-6" })}
                    </span>
                    <h3 className="font-bold text-gray-800 text-lg whitespace-pre-line">{currentTestData.title}</h3>
                  </div>
                  <span className="text-sm font-black text-green-600 tracking-wider uppercase mb-3 block">
                    Question {step + 1} of {currentTestData.questions.length}
                  </span>
                  <h3 className="mb-2">
                    {currentTestData.questions[step].q.split('\n').map((line: string, i: number) => (
                      <span key={i} className={`block ${i === 0 ? "text-2xl md:text-3xl font-black text-green-800" : "text-lg md:text-xl font-medium text-green-600/80 mt-1 font-hindi tracking-wide"}`}>
                        {line}
                      </span>
                    ))}
                  </h3>
                  <p className="text-gray-500 text-sm mt-3 font-medium flex items-center justify-center bg-gray-50 border border-gray-200 py-2 rounded-xl text-center w-full">Select all that apply (आप एक से अधिक चुन सकते हैं)</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentTestData.questions[step].options.map((option: string, idx: number) => {
                    const questionId = currentTestData.questions[step].id;
                    const isSelected = (answers[questionId] || []).includes(option);
                    const optionParts = option.split('\n');
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(questionId, option)}
                        className={`relative text-left w-full overflow-hidden transition-all duration-200 rounded-xl border-2 group
                          ${isSelected 
                            ? 'border-green-600 bg-green-50 shadow-sm' 
                            : 'border-gray-100 hover:border-green-300 hover:bg-green-50/30 bg-white'}
                        `}
                      >
                        <div className={`absolute top-0 bottom-0 left-0 bg-green-600 transition-all duration-300 ease-out ${isSelected ? 'w-1.5' : 'w-0'}`} />
                        
                        <div className={`py-3 px-4 transition-all duration-300 flex items-center justify-between ${isSelected ? 'pl-6' : ''}`}>
                          <div className="flex flex-col">
                            <span className={`font-bold text-base md:text-lg transition-colors ${isSelected ? "text-green-800" : "text-gray-800 group-hover:text-green-700"}`}>
                              {optionParts[0]}
                            </span>
                            {optionParts[1] && (
                              <span className={`text-xs md:text-sm mt-0.5 transition-colors font-hindi tracking-wide ${isSelected ? "text-green-700/80 font-medium" : "text-gray-500 font-normal group-hover:text-gray-600"}`}>
                                {optionParts[1]}
                              </span>
                            )}
                          </div>
                          {isSelected && <Check className="w-5 h-5 text-green-600 shrink-0 ml-2" strokeWidth={3} />}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100">
                  <div className="w-1/3 h-2 bg-gray-100 rounded-full overflow-hidden flex">
                    <div 
                      className="h-full bg-green-500 transition-all duration-500 ease-out"
                      style={{ width: `${((step) / currentTestData.questions.length) * 100}%` }}
                    />
                  </div>
                  <button 
                    onClick={handleNext} 
                    disabled={!answers[currentTestData.questions[step].id] || answers[currentTestData.questions[step].id].length === 0}
                    className="bg-stone-900 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {step === currentTestData.questions.length - 1 ? "Submit Test" : "Next"} <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* ANALYZING VIEW */}
          {selectedCategory && isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 border-4 border-green-100 border-t-green-600 rounded-full animate-spin mb-6" />
              <h3 className="text-3xl font-black text-gray-900 mb-3">Analyzing Diagnostics...</h3>
              <p className="text-gray-500 text-lg">Connecting your vital symptoms to Ayurvedic imbalances...</p>
            </div>
          )}

          {/* RESULTS VIEW */}
          {selectedCategory && showResult && currentTestData && !askTreatment && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center pb-10 relative"
            >
              <div 
                className="absolute inset-x-0 -top-8 bottom-0 rounded-3xl opacity-30 pointer-events-none" 
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(30%) sepia(50%) hue-rotate(80deg)' }} 
              />
              <div className="relative z-10">
                <div className="inline-block relative mb-8 mt-2">
                  <div className="absolute -top-3 -left-5 w-16 h-16 bg-green-500 rounded-xl -z-10 opacity-20 transform -rotate-12"></div>
                  <h3 className="text-3xl font-black text-green-900 whitespace-pre-line relative z-10">
                    Your Diagnostic Result{"\n"}
                    <span className="text-xl text-green-800 font-bold font-hindi tracking-wide">(आपका निदान परिणाम)</span>
                  </h3>
                </div>
                
                <div className="bg-white/95 backdrop-blur-md border-2 border-green-800 p-6 md:p-8 rounded-3xl text-left mb-8 shadow-2xl relative overflow-hidden">
                  <div className="flex justify-between items-center border-b-2 border-green-200 pb-4 mb-6 relative z-10">
                    <div>
                      <span className="font-black text-green-900 block text-2xl tracking-tight uppercase">Health Report</span>
                      <span className="text-green-700 text-sm font-bold opacity-80">Diagnosis ID: #TN-98512</span>
                    </div>
                  </div>
                  <Leaf className="w-24 h-24 text-green-600 opacity-[0.07] absolute top-4 right-4 z-0" />

                  {selectedCategory && (() => {
                    const specificAnalysis = getSpecificProblemAndRootCause(selectedCategory);
                    return (
                      <div className="mb-6 bg-green-900 border border-green-800 p-5 rounded-3xl shadow-lg relative z-10 overflow-hidden transform transition-all hover:scale-[1.01]">
                        <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-[0.08]">
                          <Activity className="w-32 h-32 text-white" />
                        </div>
                        <div className="relative z-10">
                          <div className="mb-5">
                            <span className="text-green-300 font-bold text-xs tracking-widest uppercase mb-2 flex items-center gap-2"><ClipboardList className="w-4 h-4"/> Exactly What Problem You Have</span>
                            <h4 className="text-xl md:text-2xl font-black text-white leading-tight">{specificAnalysis.problem}</h4>
                            <p className="text-green-100/80 text-sm md:text-base mt-1.5 font-hindi tracking-wide font-medium">{specificAnalysis.problemHi}</p>
                          </div>
                          <div className="border-t border-green-700/60 pt-4">
                            <span className="text-orange-300 font-bold text-xs tracking-widest uppercase mb-2 flex items-center gap-2"><Flame className="w-4 h-4"/> Diagnosed Root Cause</span>
                            <h4 className="text-base md:text-lg font-bold text-green-50 leading-relaxed">{specificAnalysis.rootCause}</h4>
                            <p className="text-green-100/80 text-sm mt-1.5 font-hindi tracking-wide font-medium">{specificAnalysis.rootCauseHi}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <ul className="space-y-4 mb-8 relative z-10">
                    {selectedCategory && getAnalysisForCategory(selectedCategory).map((analysis: any, idx: number) => (
                      <li key={idx} className="flex items-start gap-4 p-4 bg-green-50/80 rounded-2xl border border-green-100/50">
                        {idx === 0 ? <Activity className="w-6 h-6 text-green-600 shrink-0 mt-0.5" /> : <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />}
                        <div>
                          <p className="text-green-950 font-bold text-base md:text-lg mb-1">{analysis.title}</p>
                          <p className="text-green-800 text-sm leading-relaxed">{analysis.desc}</p>
                          <p className="text-green-700/90 text-sm mt-1 font-hindi tracking-wide font-medium">{analysis.hindi}</p>
                        </div>
                      </li>
                    ))}
                    <li className="flex items-start gap-4 p-4 bg-red-50/80 rounded-2xl border border-red-200 shadow-sm relative overflow-hidden">
                      <div className="absolute inset-0 bg-red-500/5 blur-xl"></div>
                      <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5 relative z-10" />
                      <div className="relative z-10">
                        <p className="text-red-950 font-bold text-base md:text-lg mb-1">Immediate Action Required</p>
                        <p className="text-red-800 text-sm leading-relaxed">Chemical fixes only mask this issue. Based on your analysis, you need an immediate root-cause Ayurvedic intervention.</p>
                        <p className="text-red-700/90 text-sm mt-1 font-hindi tracking-wide font-medium">(रसायन युक्त उत्पाद केवल समस्या को छिपाते हैं। आपके विश्लेषण के अनुसार, आपको तुरंत जड़ से प्राकृतिक इलाज शुरू करने की आवश्यकता है।)</p>
                      </div>
                    </li>
                  </ul>

                  <div className="border-t-2 border-green-200 mt-6 pt-5 flex items-center justify-between text-green-900/60 relative z-10">
                    <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                      <Leaf className="w-4 h-4" />
                      <span>© TryNeo Diagnostic</span>
                    </div>
                    <div className="text-xs font-bold tracking-widest opacity-60">CONFIDENTIAL</div>
                  </div>
                </div>

              <div className="pt-6 border-t border-gray-200 relative z-10">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">How do you want to treat this? <br/><span className="text-lg text-gray-600 font-hindi tracking-wide">(आप इसका इलाज कैसे करना चाहते हैं?)</span></h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                     onClick={() => setAskTreatment(true)} 
                     className="bg-green-50 hover:bg-green-100 border-2 border-green-600 text-green-900 p-6 rounded-2xl transition-all text-left group"
                  >
                     <h5 className="font-black text-xl mb-2">100% Natural solution 🌿 <br/><span className="text-base text-green-700 font-hindi tracking-wide">(100% प्राकृतिक समाधान)</span></h5>
                     <p className="text-sm text-green-800 font-medium font-hindi tracking-wide">I want to fix my lifestyle, diet, and habits through detailed videos to heal at the root cause. (मैं वीडियो के माध्यम से अपनी जीवनशैली और आहार को जड़ से ठीक करना चाहता हूँ।)</p>
                  </button>
                  <button 
                     onClick={() => setAskTreatment(true)}
                     className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-2xl shadow-lg transition-all text-left transform hover:-translate-y-1"
                  >
                     <h5 className="font-black text-xl mb-2 text-white">Natural Product + Videos 🚀 <br/><span className="text-base text-green-100 font-hindi tracking-wide">(प्राकृतिक उत्पाद + वीडियो कोर्स)</span></h5>
                     <p className="text-sm text-green-50 font-medium font-hindi tracking-wide">I want the fastest results possible with TryNeo physical Ayurvedic products PLUS the video course. (मैं उत्पादों और वीडियो कोर्स के साथ सबसे तेज़ परिणाम चाहता हूँ।)</p>
                  </button>
                </div>
              </div>
              </div>
            </motion.div>
          )}

          {/* FINAL TREATMENT CHOICE */}
          {selectedCategory && showResult && askTreatment && currentTestData && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-left"
            >
              <button 
                onClick={() => setAskTreatment(false)}
                className="mb-6 flex items-center gap-2 text-gray-500 hover:text-gray-800 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Go back
              </button>

              <h3 className="text-3xl font-black text-gray-900 mb-6">Select your Recovery Path <span className="text-xl text-gray-500 block mt-1 font-hindi tracking-wide">(अपना रिकवरी मार्ग चुनें)</span></h3>

              <div className="space-y-6">
                {/* COURSE ONLY */}
                <div className="border-2 border-gray-200 rounded-3xl p-6 md:p-8 relative overflow-hidden bg-white">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">100% Natural Video Path</h4>
                  <p className="text-gray-600 mb-6 text-sm md:text-base leading-relaxed">
                    Learn ancient Ayurvedic techniques. Get access to <strong>10-20 highly detailed video modules</strong> teaching you the exact diet, fasting protocols, and holistic lifestyle hacks to fix your internal microbiome. No physical products included.
                    <br/><br/>
                    <span className="text-gray-500 text-sm font-hindi tracking-wide leading-relaxed">(10-20 विस्तृत वीडियो के माध्यम से सटीक आहार, उपवास के नियम और जीवनशैली के रहस्य सीखें। इसमें कोई उत्पाद शामिल नहीं है।)</span>
                  </p>
                  <button 
                    onClick={() => proceedToEnroll("course")}
                    className="w-full bg-white border-2 border-green-600 text-green-700 font-bold py-4 px-6 rounded-xl hover:bg-green-50 transition shadow-sm flex items-center justify-center text-lg"
                  >
                    <span className="mr-3">Enroll Now • Rs 1499</span>
                    <PlayCircle className="w-6 h-6" />
                  </button>
                </div>

                {/* COMBO (RECOMMENDED) */}
                <div className="border-2 border-amber-400 rounded-3xl p-6 md:p-8 relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 shadow-xl">
                  <div className="absolute top-0 right-0 bg-amber-400 text-amber-950 text-xs font-black px-4 py-1 rounded-bl-xl tracking-wider">
                    HIGHLY RECOMMENDED
                  </div>
                  <h4 className="text-2xl font-bold text-amber-950 mb-2">The Ultimate Healing Combo</h4>
                  <p className="text-amber-800 mb-6 text-sm md:text-base leading-relaxed">
                    <strong>Why combine them?</strong> Because natural knowledge takes weeks to show physical changes.<br/><br/>
                    When you pair our <strong>TryNeo Ayurvedic Products</strong> (instant topical/internal herbs) with the <strong>10-20 Video Solutions Course</strong> (fixing the root cause permanently), you heal <strong>10x faster</strong> in a 100% natural, organic way.
                    <br/><br/>
                    <span className="text-amber-900/80 text-sm font-hindi tracking-wide leading-relaxed">(उत्पाद तुरंत बाहरी रूप से काम करता है, और वीडियो कोर्स अंदरूनी जड़ को खत्म करता है। दोनों मिलकर आपको 10 गुना तेज़ी से प्राकृतिक परिणाम देते हैं!)</span>
                  </p>
                  <button 
                    onClick={() => proceedToEnroll("combo")}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black py-4 px-6 rounded-xl hover:shadow-[0_10px_20px_rgba(245,158,11,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center text-lg shadow-md"
                  >
                    <span className="mr-3">Get the Full Combo • Rs 2999</span>
                    <ShoppingBag className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
          </>
          )}

          {activeTab === "products" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-full"
            >
              <div className="text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-3">Recommended Products</h3>
                <p className="text-gray-500">Solve your problems with Natural + Ayurved and Herbal + Modern Science + Video solutions for a natural and permanent solution.</p>
              </div>

              <div className="space-y-6">
                {/* Hair Folder */}
                <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 flex items-center gap-3 border-b border-amber-100/50">
                    <FolderOpen className="w-6 h-6 text-amber-500" />
                    <h4 className="text-xl font-bold text-amber-900">Hair Section</h4>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-2 flex-wrap mb-6">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Hairfall</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Hair Regrowth</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Dandruff</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Grey Hair</span>
                      <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-sm rounded-full text-xs font-black flex items-center gap-1.5 transform hover:scale-105 transition-transform"><PlayCircle className="w-3.5 h-3.5" /> Video Solutions</span>
                    </div>

                    <button 
                      onClick={() => onOpenEnroll && onOpenEnroll('hair')}
                      className="w-full text-left p-5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 hover:border-amber-400 hover:shadow-md rounded-2xl group transition-all"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="inline-block px-2 py-1 bg-amber-500 text-white text-[10px] font-black tracking-widest uppercase rounded mb-2">Premium Selection</div>
                          <h5 className="font-bold text-amber-900 text-lg md:text-xl mb-1 group-hover:text-amber-700 transition-colors">Hairfall + Dandruff + Grey Hair + Regrowth + Video Solutions Combo</h5>
                          <p className="text-sm text-amber-800 leading-relaxed font-medium">Solve your Hair problem By Natural + Ayurved and Herbal + Modern Science + Video solution for natural and permanent solution here.</p>
                        </div>
                        <div className="shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                          <ChevronRight className="w-5 h-5" />
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Skin Folder */}
                <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 px-6 py-4 flex items-center gap-3 border-b border-pink-100/50">
                    <FolderOpen className="w-6 h-6 text-pink-500" />
                    <h4 className="text-xl font-bold text-pink-900">Skin Section</h4>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-2 flex-wrap mb-6">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Skin Care</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Pimple/Acne Treatment</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Glowing Skin</span>
                    </div>

                    <button 
                      onClick={() => onOpenEnroll && onOpenEnroll('skin')}
                      className="w-full text-left p-5 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 hover:border-pink-400 hover:shadow-md rounded-2xl group transition-all"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="inline-block px-2 py-1 bg-pink-500 text-white text-[10px] font-black tracking-widest uppercase rounded mb-2">Premium Selection</div>
                          <h5 className="font-bold text-pink-900 text-lg md:text-xl mb-1 group-hover:text-pink-700 transition-colors">Natural Skin Treatment + Video Solution Combo</h5>
                          <p className="text-sm text-pink-800 leading-relaxed font-medium">Achieve glass skin naturally with our Ayurvedic skin healing protocol + intensive video masterclass.</p>
                        </div>
                        <div className="shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
                          <ChevronRight className="w-5 h-5" />
                        </div>
                      </div>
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
