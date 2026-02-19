import { FadeIn } from './FadeIn';
import { useState } from 'react';
import { Calculator, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';

export const BMICalculator = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m
    
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
    }
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
  };

  const getBmiStatus = (bmi: number) => {
    if (bmi < 18.5) return { text: "Underweight", color: "text-blue-600", bg: "bg-blue-100" };
    if (bmi < 25) return { text: "Normal", color: "text-green-600", bg: "bg-green-100" };
    if (bmi < 30) return { text: "Overweight", color: "text-amber-600", bg: "bg-amber-100" };
    return { text: "Obese", color: "text-red-600", bg: "bg-red-100" };
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
            किन लोगों के लिए सही है?
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn direction="right">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-700">डॉक्टर आमतौर पर इन्हें सलाह देते हैं:</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                  <span className="font-bold text-emerald-700 text-xl">BMI &gt; 30</span>
                  <span className="text-slate-600">जिन्हें मोटापा (Obesity) है</span>
                </li>
                <li className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                  <span className="font-bold text-emerald-700 text-xl">BMI &gt; 27</span>
                  <span className="text-slate-600">+ साथ में Diabetes, BP या Cholesterol है</span>
                </li>
              </ul>
              
              <div className="bg-red-50 p-6 rounded-xl border border-red-100 mt-6">
                <h4 className="font-bold text-red-800 mb-2">❌ इनके लिए नहीं है:</h4>
                <ul className="list-disc list-inside text-red-700 space-y-1">
                  <li>सिर्फ थोड़ा वजन कम करने के लिए (Cosmetic weight loss)</li>
                  <li>गर्भवती महिलाएं (Pregnant women)</li>
                  <li>Type 1 Diabetes (बिना डॉक्टर सलाह के)</li>
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Calculator className="text-emerald-600" /> BMI कैलकुलेटर
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">वजन (Weight) - kg</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Ex: 75"
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">लंबाई (Height) - cm</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Ex: 170"
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={calculateBMI}
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Calculate
                  </button>
                  <button 
                    onClick={reset}
                    className="p-3 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-colors"
                  >
                    <RefreshCcw size={20} />
                  </button>
                </div>

                {bmi && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-4 rounded-xl text-center ${getBmiStatus(bmi).bg}`}
                  >
                    <p className="text-slate-600 text-sm">आपका BMI</p>
                    <p className={`text-4xl font-bold ${getBmiStatus(bmi).color}`}>{bmi}</p>
                    <p className={`font-medium mt-1 ${getBmiStatus(bmi).color}`}>{getBmiStatus(bmi).text}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
