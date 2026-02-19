import { FadeIn } from './FadeIn';
import { useState } from 'react';
import { motion } from 'motion/react';

const myths = [
  {
    myth: "बस कम खाओ और चलो, वजन कम हो जाएगा।",
    truth: "मोटापा एक Metabolic Disease है। कई बार हार्मोनल असंतुलन के कारण सिर्फ कम खाने से वजन कम नहीं होता।"
  },
  {
    myth: "Injection लेने से बॉडी खराब हो जाएगी।",
    truth: "ये दवाइयाँ सालों की रिसर्च के बाद बनी हैं। डॉक्टर की देखरेख में ये सुरक्षित हो सकती हैं।"
  },
  {
    myth: "एक बार वजन कम हुआ तो हमेशा कम रहेगा।",
    truth: "मोटापा एक क्रॉनिक बीमारी (Chronic Disease) है। जैसे BP/Sugar की दवा चलती है, वैसे ही इसे भी maintain करना पड़ सकता है।"
  }
];

export const Myths = () => {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
            मिथक बनाम सच्चाई (Myths vs Truth)
          </h2>
        </FadeIn>

        <div className="space-y-6">
          {myths.map((item, index) => (
            <MythCard key={index} myth={item.myth} truth={item.truth} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MythCard = ({ myth, truth, index }: { myth: string, truth: string, index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <FadeIn delay={index * 0.1}>
      <div 
        className="cursor-pointer perspective-1000 group h-48"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div 
          className="relative w-full h-full"
          animate={{ rotateX: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front - Myth */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex items-center justify-between backface-hidden">
            <div>
              <span className="text-xs font-bold tracking-wider text-red-500 uppercase mb-1 block">Myth (मिथक)</span>
              <h3 className="text-xl font-semibold text-slate-800">"{myth}"</h3>
            </div>
            <span className="text-sm text-slate-400 bg-slate-50 px-3 py-1 rounded-full shrink-0 ml-4">Tap to see Truth</span>
          </div>

          {/* Back - Truth */}
          <div 
            className="absolute inset-0 w-full h-full bg-emerald-600 rounded-2xl p-8 flex items-center justify-center text-center backface-hidden"
            style={{ transform: "rotateX(180deg)" }}
          >
            <div>
              <span className="text-xs font-bold tracking-wider text-emerald-200 uppercase mb-1 block">Truth (सच्चाई)</span>
              <h3 className="text-xl font-semibold text-white">{truth}</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </FadeIn>
  );
};
