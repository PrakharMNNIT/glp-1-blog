import { FadeIn } from './FadeIn';
import { useState } from 'react';
import { CheckCircle, XCircle, HelpCircle, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';

export const EligibilityQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const questions = [
    {
      id: 1,
      text: "क्या आपका BMI 30 से अधिक है? (या 27 से अधिक और साथ में BP/Sugar है?)",
      subtext: "अगर नहीं पता, तो ऊपर BMI कैलकुलेटर का उपयोग करें।"
    },
    {
      id: 2,
      text: "क्या आप गर्भवती हैं या प्रेगनेंसी प्लान कर रही हैं?",
      subtext: "Are you pregnant or planning pregnancy?"
    },
    {
      id: 3,
      text: "क्या आपके परिवार में किसी को Thyroid Cancer (MTC) का इतिहास है?",
      subtext: "Personal or family history of Medullary Thyroid Carcinoma?"
    }
  ];

  const handleAnswer = (answer: boolean) => {
    setAnswers({ ...answers, [step]: answer });
    if (step < questions.length) {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  const getResult = () => {
    // Logic:
    // Q1 (BMI): Must be YES
    // Q2 (Pregnancy): Must be NO
    // Q3 (Thyroid): Must be NO
    
    if (answers[0] === false) return "not_eligible_bmi";
    if (answers[1] === true) return "not_eligible_pregnancy";
    if (answers[2] === true) return "not_eligible_thyroid";
    return "eligible";
  };

  return (
    <section className="py-20 px-4 bg-blue-50">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
            क्या आप इसके लिए योग्य हैं? (Eligibility Quiz)
          </h2>
        </FadeIn>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-blue-100 min-h-[400px] flex flex-col justify-center">
          {step < questions.length ? (
            <div className="p-8 md:p-12 text-center">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                सवाल {step + 1} / {questions.length}
              </span>
              
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {questions[step].text}
              </h3>
              {questions[step].subtext && (
                <p className="text-slate-500 mb-8">{questions[step].subtext}</p>
              )}

              <div className="flex gap-4 justify-center">
                <button 
                  onClick={() => handleAnswer(true)}
                  className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-lg transition-colors min-w-[120px]"
                >
                  हाँ (Yes)
                </button>
                <button 
                  onClick={() => handleAnswer(false)}
                  className="px-8 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold text-lg transition-colors min-w-[120px]"
                >
                  नहीं (No)
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 md:p-12 text-center">
              {getResult() === 'eligible' ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    आप डॉक्टर से बात कर सकते हैं
                  </h3>
                  <p className="text-slate-600 mb-8">
                    आपकी स्थिति इन दवाओं के लिए उपयुक्त लग रही है। लेकिन अंतिम निर्णय आपके डॉक्टर का ही होगा।
                  </p>
                </motion.div>
              ) : (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    शायद यह आपके लिए सही नहीं है
                  </h3>
                  <p className="text-slate-600 mb-8">
                    {getResult() === 'not_eligible_bmi' && "आपका BMI इन दवाओं के लिए निर्धारित सीमा से कम है।"}
                    {getResult() === 'not_eligible_pregnancy' && "गर्भावस्था (Pregnancy) के दौरान ये दवाइयाँ सुरक्षित नहीं मानी जातीं।"}
                    {getResult() === 'not_eligible_thyroid' && "Thyroid Cancer की हिस्ट्री होने पर ये दवाइयाँ नहीं दी जातीं।"}
                  </p>
                </motion.div>
              )}
              
              <button 
                onClick={reset}
                className="text-blue-600 font-medium hover:underline flex items-center justify-center gap-2 mx-auto"
              >
                <RefreshCcw size={16} /> फिर से चेक करें
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
