import { FadeIn } from './FadeIn';
import { IndianRupee, ShieldAlert } from 'lucide-react';

export const Cost = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
            भारत में खर्च और जरूरी बातें
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn direction="right">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
                  <IndianRupee />
                </div>
                <h3 className="text-xl font-bold text-slate-800">महंगा इलाज (Cost)</h3>
              </div>
              <p className="text-slate-600 mb-4">
                ये दवाइयाँ अभी भारत में काफी महंगी हो सकती हैं। यह एक महीने का खर्चा नहीं है, बल्कि लंबे समय तक चलने वाला इलाज है।
              </p>
              <ul className="space-y-2 text-sm text-slate-500 list-disc list-inside">
                <li>मासिक खर्च हजारों में हो सकता है</li>
                <li>Insurance अक्सर इसे cover नहीं करता</li>
                <li>लंबे समय तक commitment चाहिए</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-red-50 p-8 rounded-3xl border border-red-100 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-700">
                  <ShieldAlert />
                </div>
                <h3 className="text-xl font-bold text-red-900">सावधानी (Warning)</h3>
              </div>
              <p className="text-red-800 mb-4">
                कभी भी बिना डॉक्टर की सलाह के ये दवाइयाँ न लें।
              </p>
              <ul className="space-y-2 text-sm text-red-700 list-disc list-inside">
                <li>नकली दवाओं (Fake medicines) से सावधान रहें</li>
                <li>Self-medication खतरनाक हो सकता है</li>
                <li>सही डोज़ और ब्रांड डॉक्टर ही तय करेंगे</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
