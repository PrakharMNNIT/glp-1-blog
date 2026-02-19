import { FadeIn } from './FadeIn';
import { Dumbbell, Moon, Salad, BrainCircuit, CheckCircle2 } from 'lucide-react';

export const Lifestyle = () => {
  return (
    <section className="py-24 px-4 bg-emerald-50/50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              यह जादू नहीं है <span className="text-emerald-600">(No Magic Pill)</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              दवा सिर्फ एक "टूल" है। अगर आप जीवनशैली नहीं बदलेंगे, तो दवा बंद करने पर वजन वापस आ सकता है।
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FadeIn delay={0.1}>
            <div className="bg-white p-8 rounded-[2rem] h-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                <Salad size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Protein Intake</h3>
              <p className="text-slate-600 leading-relaxed">
                दाल, पनीर, अंडे, या चिकन। प्रोटीन मांसपेशियों (muscles) को बचाता है और पेट भरा रखता है।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-white p-8 rounded-[2rem] h-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <Dumbbell size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Strength Training</h3>
              <p className="text-slate-600 leading-relaxed">
                हफ्ते में 2-3 बार हल्की कसरत जरूरी है ताकि fat के साथ muscle loss न हो।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white p-8 rounded-[2rem] h-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <Moon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Proper Sleep</h3>
              <p className="text-slate-600 leading-relaxed">
                7-8 घंटे की नींद। नींद पूरी न होने पर भूख वाले हार्मोन (Ghrelin) बढ़ते हैं।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="bg-white p-8 rounded-[2rem] h-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                <BrainCircuit size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Stress Management</h3>
              <p className="text-slate-600 leading-relaxed">
                तनाव (Stress) से Cortisol बढ़ता है जो पेट की चर्बी (Belly Fat) बढ़ाता है।
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.5} className="mt-12">
          <div className="bg-emerald-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
               <svg width="100%" height="100%">
                 <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                   <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                 </pattern>
                 <rect width="100%" height="100%" fill="url(#grid)" />
               </svg>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                सफलता का मंत्र (Success Formula)
              </h3>
              <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-emerald-100 text-lg md:text-xl font-medium">
                <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-400" /> सही दवा</span>
                <span className="text-emerald-600">+</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-400" /> अच्छा खाना</span>
                <span className="text-emerald-600">+</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-400" /> सक्रिय जीवन</span>
                <span className="text-emerald-600">=</span>
                <span className="text-white font-bold bg-emerald-800 px-4 py-1 rounded-lg">स्वस्थ जीवन</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
