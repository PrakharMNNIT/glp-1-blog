import { FadeIn } from './FadeIn';
import { Check, ArrowRight, Pill } from 'lucide-react';

export const Medicines = () => {
  return (
    <section className="py-24 px-4 bg-white relative">
      <div className="absolute inset-0 bg-slate-50/50 skew-y-3 transform origin-top-left -z-10"></div>
      
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-6">
              <Pill size={24} />
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Ozempic और Mounjaro क्या हैं?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              ये दोनों नई पीढ़ी की दवाइयाँ हैं जो न केवल शुगर कंट्रोल करती हैं, बल्कि वजन कम करने में भी मदद करती हैं।
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Ozempic Card */}
          <FadeIn direction="right" className="h-full">
            <div className="group relative bg-white rounded-[2rem] p-8 border border-slate-200 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[4rem] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              
              <div className="relative mb-8">
                <h3 className="text-3xl font-bold text-slate-900 mb-1">Ozempic</h3>
                <p className="text-blue-600 font-medium text-lg">Semaglutide</p>
              </div>
              
              <ul className="space-y-5 mb-8 flex-grow">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-blue-600 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 text-lg">GLP-1 हार्मोन की तरह काम करता है</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-blue-600 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 text-lg">हफ्ते में एक बार (Weekly Injection)</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-blue-600 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 text-lg">भूख (Appetite) कम करता है</span>
                </li>
              </ul>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2 text-blue-700 font-semibold group-hover:gap-3 transition-all">
                  Wegovy नाम से भी उपलब्ध <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Mounjaro Card */}
          <FadeIn direction="left" className="h-full">
            <div className="group relative bg-slate-900 rounded-[2rem] p-8 border border-slate-800 shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-[4rem] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              
              <div className="relative mb-8">
                <h3 className="text-3xl font-bold text-white mb-1">Mounjaro</h3>
                <p className="text-purple-400 font-medium text-lg">Tirzepatide</p>
              </div>
              
              <ul className="space-y-5 mb-8 flex-grow">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-purple-400 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-300 text-lg">GLP-1 + GIP (दोहरे हार्मोन)</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-purple-400 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-300 text-lg">हफ्ते में एक बार (Weekly Injection)</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-purple-400 w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-slate-300 text-lg">Ozempic से थोड़ा अधिक प्रभावी</span>
                </li>
              </ul>

              <div className="pt-6 border-t border-slate-800">
                <div className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all">
                  Zepbound नाम से भी उपलब्ध <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
