import { FadeIn } from './FadeIn';
import { AlertTriangle, Info } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const SideEffects = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 bg-amber-50">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
            Side Effects (ईमानदारी से समझें)
          </h2>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 mb-8">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                <AlertTriangle />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">कोई भी दवा बिना रिस्क नहीं होती</h3>
                <p className="text-slate-600">
                  ज्यादातर लोगों को शुरुआत में पेट से जुड़ी दिक्कतें होती हैं, जो समय के साथ ठीक हो जाती हैं। इसीलिए डॉक्टर हमेशा <span className="font-semibold">कम डोज़ (Low Dose)</span> से शुरू करते हैं।
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.2}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 h-full">
              <h4 className="font-bold text-lg text-slate-700 mb-4 border-b pb-2">आम दुष्प्रभाव (Common)</h4>
              <ul className="space-y-2 text-slate-600">
                <li>🤢 मितली (Nausea) - सबसे आम</li>
                <li>🤮 उल्टी (Vomiting)</li>
                <li>🤐 कब्ज (Constipation) या दस्त (Diarrhea)</li>
                <li>🔥 पेट में जलन (Acidity)</li>
                <li>📉 भूख न लगना</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 h-full">
              <h4 className="font-bold text-lg text-slate-700 mb-4 border-b pb-2">गंभीर लेकिन दुर्लभ (Rare)</h4>
              <ul className="space-y-2 text-slate-600">
                <li>⚠️ Pancreatitis (अग्न्याशय में सूजन)</li>
                <li>⚠️ Gallbladder problems (पित्ताशय की पथरी)</li>
                <li>⚠️ Thyroid Tumor risk (केवल चूहों में देखा गया, इंसानों में दुर्लभ)</li>
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.4} className="mt-8 text-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-emerald-700 font-medium hover:text-emerald-800 flex items-center justify-center gap-2 mx-auto"
          >
            <Info size={18} />
            {isOpen ? "जानकारी छिपाएं" : "डोज़ (Dose) के बारे में और जानें"}
          </button>
          
          <AnimatePresence>
            {isOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 bg-white p-6 rounded-xl text-left max-w-2xl mx-auto border border-slate-200">
                  <p className="text-slate-600">
                    शरीर को आदत डालने के लिए, डॉक्टर आमतौर पर सबसे कम डोज़ (जैसे 0.25mg) से शुरू करते हैं और हर 4 हफ्ते में डोज़ बढ़ाते हैं। इससे Side Effects कम होते हैं।
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>
      </div>
    </section>
  );
};
