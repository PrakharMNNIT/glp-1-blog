import { FadeIn } from './FadeIn';
import { Battery, BatteryLow, History } from 'lucide-react';

export const Metabolism = () => {
  return (
    <section id="metabolism" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
            वज़न कम करना इतना मुश्किल क्यों होता है?
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="right">
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              <p>
                हमारा शरीर <span className="font-semibold text-emerald-700">ऊर्जा (energy) बचाने</span> के लिए बना है।
                हजारों साल पहले खाना कम मिलता था, इसलिए शरीर ने fat store करना सीखा।
              </p>
              <p>
                आज खाना ज्यादा है, लेकिन शरीर की programming वही पुरानी है।
                जब हम डाइट (diet) करते हैं, तो शरीर सोचता है "अकाल पड़ गया" (famine)।
              </p>
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <p className="font-medium text-blue-900">
                  💡 आसान उदाहरण:
                </p>
                <p className="mt-2 text-blue-800">
                  “जैसे Inverter बिजली जाने पर 'Power Save Mode' में चला जाता है, वैसे ही कम खाने पर हमारा शरीर Metabolism धीमा कर देता है।”
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <History className="text-emerald-600" /> पुराना समय vs आज
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700">
                    <BatteryLow />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">पुराना समय</p>
                    <p className="text-sm text-slate-600">खाना कम, मेहनत ज्यादा = Fat जरूरी था</p>
                  </div>
                </div>
                
                <div className="w-full h-px bg-slate-200"></div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700">
                    <Battery />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">आज का समय</p>
                    <p className="text-sm text-slate-600">खाना ज्यादा, मेहनत कम = Fat जमा होता है</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
