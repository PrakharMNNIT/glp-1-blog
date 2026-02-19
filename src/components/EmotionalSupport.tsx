import { FadeIn } from './FadeIn';
import { HeartHandshake, Smile } from 'lucide-react';

export const EmotionalSupport = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 mx-auto mb-8">
            <HeartHandshake size={40} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            यह आपकी गलती नहीं है
          </h2>
          <h3 className="text-xl text-slate-600 mb-10 font-medium">
            (It's Not Your Fault)
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-rose-100 shadow-sm">
              <h4 className="text-lg font-bold text-slate-800 mb-4">🧠 बायोलॉजी को समझें</h4>
              <p className="text-slate-600 leading-relaxed">
                समाज अक्सर कहता है कि मोटापा "आलस" की निशानी है। लेकिन विज्ञान कहता है कि यह एक जटिल हार्मोनल बीमारी है। जब आपका शरीर ही फैट जमा करने के लिए प्रोग्राम्ड हो, तो सिर्फ इच्छाशक्ति (willpower) काफी नहीं होती।
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-rose-100 shadow-sm">
              <h4 className="text-lg font-bold text-slate-800 mb-4">❤️ खुद को दोष न दें</h4>
              <p className="text-slate-600 leading-relaxed">
                मदद मांगना कमजोरी नहीं है। अगर आपको डायबिटीज होती, तो क्या आप इंसुलिन लेने में शर्म महसूस करते? मोटापा भी एक मेडिकल कंडीशन है। इसके इलाज के लिए कदम उठाना "स्वार्थ" नहीं, बल्कि "सेहतमंद" फैसला है।
              </p>
            </div>
          </div>

          <div className="mt-12 inline-flex items-center gap-2 text-rose-700 font-medium bg-rose-100 px-6 py-3 rounded-full">
            <Smile size={20} />
            <span>आप अकेले नहीं हैं। लाखों लोग इस संघर्ष में आपके साथ हैं।</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
