import { FadeIn } from './FadeIn';
import { ArrowDown, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 via-blue-50/50 to-white overflow-hidden px-4 pt-20 pb-20">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/40 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/4"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center z-10 relative">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-medium mb-8">
            <Sparkles size={14} className="text-emerald-500" />
            <span>Health Education • स्वास्थ्य जानकारी</span>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-8">
            वज़न कम करना <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              इतना मुश्किल क्यों है?
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-xl md:text-2xl text-slate-600 mb-4 font-medium max-w-3xl mx-auto">
            और क्या Ozempic या Mounjaro सही विकल्प हैं?
          </p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            आसान भाषा में पूरी जानकारी — माता-पिता और बड़ों के लिए विशेष रूप से तैयार की गई गाइड।
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => document.getElementById('metabolism')?.scrollIntoView({ behavior: 'smooth' })} 
              className="group px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
            >
              पढ़ना शुरू करें 
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('bmi')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full font-semibold text-lg transition-all shadow-sm hover:shadow-md"
            >
              BMI चेक करें
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
