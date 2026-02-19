import { FadeIn } from './FadeIn';
import { ShieldCheck, FileText, BookOpen } from 'lucide-react';

export const Trust = () => {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block p-3 bg-blue-100 text-blue-700 rounded-full mb-4">
              <ShieldCheck size={32} />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              विज्ञान और भरोसा (Science & Trust)
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              ये दवाइयाँ कोई जादू-टोना नहीं हैं। ये दशकों की मेडिकल रिसर्च और कड़े परीक्षणों (Clinical Trials) का परिणाम हैं।
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          <FadeIn delay={0.1}>
            <div className="bg-white p-6 rounded-2xl border-t-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">15+ साल की रिसर्च</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                GLP-1 हार्मोन पर रिसर्च 1980 के दशक से चल रही है। 2005 में पहली दवा (Exenatide) आई थी। Ozempic और Mounjaro इसी विज्ञान का आधुनिक रूप हैं।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-white p-6 rounded-2xl border-t-4 border-emerald-500 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">प्रभावी परिणाम</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                बड़े Clinical Trials (जैसे STEP और SURMOUNT) में देखा गया कि इन दवाओं से लोगों का 15% से 20% तक वजन कम हुआ, जो पहले केवल सर्जरी से संभव था।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white p-6 rounded-2xl border-t-4 border-purple-500 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">FDA Approved</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                अमेरिकी FDA और भारतीय CDSCO जैसी संस्थाओं ने इन्हें मोटापे और डायबिटीज के इलाज के लिए सुरक्षित और प्रभावी माना है (डॉक्टर की देखरेख में)।
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.4} className="mt-12">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-slate-400" /> प्रमुख अध्ययन (Key Studies):
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-start gap-2">
                <FileText size={16} className="mt-1 flex-shrink-0" />
                <span>Wilding JPH, et al. "Once-Weekly Semaglutide in Adults with Overweight or Obesity." <i>The New England Journal of Medicine</i>, 2021.</span>
              </li>
              <li className="flex items-start gap-2">
                <FileText size={16} className="mt-1 flex-shrink-0" />
                <span>Jastreboff AM, et al. "Tirzepatide Once Weekly for the Treatment of Obesity." <i>The New England Journal of Medicine</i>, 2022.</span>
              </li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
