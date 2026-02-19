import { FadeIn } from './FadeIn';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "क्या मुझे यह दवा हमेशा लेनी पड़ेगी?",
    answer: "संभवतः हाँ। मोटापा एक क्रॉनिक बीमारी है। जैसे ही आप दवा बंद करते हैं, भूख वापस आ सकती है और वजन बढ़ सकता है। डॉक्टर इसे लंबे समय के इलाज की तरह देखते हैं।"
  },
  {
    question: "क्या यह Insulin है?",
    answer: "नहीं, यह इंसुलिन नहीं है। हालांकि यह डायबिटीज में भी काम आती है, लेकिन यह अलग तरह से काम करती है (GLP-1 हार्मोन)।"
  },
  {
    question: "क्या मैं इसे ऑनलाइन खरीद सकता हूँ?",
    answer: "नहीं। यह Prescription Medicine है। इसे केवल डॉक्टर की सलाह और पर्चे पर ही खरीदना चाहिए। ऑनलाइन नकली दवाओं से सावधान रहें।"
  },
  {
    question: "वजन कम होने में कितना समय लगता है?",
    answer: "हर किसी का शरीर अलग होता है। आमतौर पर 3-6 महीने में अच्छा असर दिखता है, लेकिन इसके साथ डाइट और एक्सरसाइज भी जरूरी है।"
  }
];

export const FAQ = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
            अक्सर पूछे जाने वाले सवाल (FAQ)
          </h2>
        </FadeIn>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer, index }: { question: string, answer: string, index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <FadeIn delay={index * 0.1}>
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-slate-50 transition-colors"
        >
          <span className="font-bold text-slate-800 text-lg">{question}</span>
          <span className={`p-2 rounded-full ${isOpen ? 'bg-slate-200' : 'bg-slate-100'} transition-colors`}>
            {isOpen ? <Minus size={20} /> : <Plus size={20} />}
          </span>
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="p-6 pt-0 text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                {answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  );
};
