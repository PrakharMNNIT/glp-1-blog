import { FadeIn } from './FadeIn';
import { Heart, Coffee, QrCode, Github, Twitter } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Footer = () => {
  const [showUPI, setShowUPI] = useState(false);

  return (
    <footer className="bg-slate-900 text-slate-300 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-8">
            <Heart size={32} fill="currentColor" />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            निष्कर्ष (Conclusion)
          </h2>
          
          <p className="text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            वजन कम करना सिर्फ इच्छाशक्ति (willpower) की बात नहीं है। हार्मोन और biology की इसमें बड़ी भूमिका है।
            नई दवाइयाँ मदद कर सकती हैं, लेकिन सही जानकारी और डॉक्टर की सलाह सबसे जरूरी है।
          </p>

          <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 inline-block mb-12">
            <p className="text-emerald-400 font-medium">
              "एक समझदार फैसला वही है जो सही जानकारी पर आधारित हो।"
            </p>
          </div>

          <div className="text-sm text-slate-500 border-t border-slate-800 pt-8 mb-12">
            <p className="mb-2">⚠️ Disclaimer: This website is for educational purposes only.</p>
            <p>Please consult a qualified doctor before starting any medication.</p>
            <p className="mt-4">© {new Date().getFullYear()} Health Education India</p>
          </div>

          {/* Developer Footer */}
          <div className="pt-8 border-t border-slate-800/50">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-slate-400 flex-wrap">
              <span className="flex items-center gap-1">
                Made with <Heart size={14} className="text-red-500 fill-current" /> by 
                <a href="https://prax-portfolio-one.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
                  Prax Lannister
                </a>
              </span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span className="flex items-center gap-4">
                Follow me on
                <a href="https://github.com/PrakharMNNIT" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                  <Github size={14} /> GitHub
                </a>
                &
                <a href="https://x.com/ByteByByteSrSDE" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                  <Twitter size={14} /> X (Twitter)
                </a>
              </span>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center items-center gap-4">
                <a 
                  href="https://ko-fi.com/praxlannister?ref=webapp_footer" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-5 py-2.5 bg-[#FF5E5B] text-white rounded-full font-medium hover:bg-[#ff4542] transition-all shadow-lg hover:shadow-red-500/20 flex items-center gap-2 text-sm"
                >
                  <Coffee size={16} /> Support via Ko-fi
                </a>
                <button 
                  onClick={() => setShowUPI(!showUPI)}
                  className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-full font-medium hover:bg-slate-700 hover:text-white transition-all border border-slate-700 flex items-center gap-2 text-sm"
                >
                  <QrCode size={16} /> In India? Use UPI
                </button>
              </div>

              <AnimatePresence>
                {showUPI && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-white rounded-2xl text-slate-900 max-w-sm mx-auto shadow-xl">
                      <p className="font-bold text-lg mb-1 text-slate-800">Support via UPI</p>
                      <p className="text-slate-500 text-sm mb-4">Scan using any UPI app</p>
                      
                      {/* Placeholder for QR Code - Using a generated QR code style for visual */}
                      <div className="w-48 h-48 bg-slate-100 mx-auto rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 mb-4 relative overflow-hidden group">
                        <QrCode size={64} className="text-slate-300" />
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow-sm">QR Code Placeholder</span>
                        </div>
                      </div>
                      
                      <div className="bg-slate-100 p-3 rounded-lg flex items-center justify-between gap-2 border border-slate-200">
                        <code className="text-sm font-mono text-slate-700 font-semibold">praxlannister@upi</code>
                        <button 
                          onClick={() => navigator.clipboard.writeText('praxlannister@upi')}
                          className="text-xs bg-white px-2 py-1 rounded border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};
