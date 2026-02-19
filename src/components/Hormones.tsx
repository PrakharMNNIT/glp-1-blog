import { FadeIn } from './FadeIn';
import { Brain, Utensils, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export const Hormones = () => {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
            भूख और हार्मोन कैसे काम करते हैं?
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.1}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-4">
                <Utensils />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Ghrelin (ग्रेलिन)</h3>
              <p className="text-slate-600">
                यह <span className="font-semibold">"भूख बढ़ाने वाला"</span> हार्मोन है। जब पेट खाली होता है, यह दिमाग को signal भेजता है कि "खाना खाओ"।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4">
                <Activity />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Leptin (लेप्टिन)</h3>
              <p className="text-slate-600">
                यह <span className="font-semibold">"पेट भरने का"</span> signal देता है। यह बताता है कि शरीर में काफी ऊर्जा है, अब और खाने की जरूरत नहीं।
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full ring-2 ring-emerald-500 ring-offset-2">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
                <Brain />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">GLP-1</h3>
              <p className="text-slate-600">
                यह सबसे महत्वपूर्ण है। खाने के बाद यह आंतों (gut) से निकलता है और दिमाग को बताता है कि "पेट भर गया है"।
              </p>
              <div className="mt-4 text-xs font-semibold text-emerald-700 bg-emerald-50 p-2 rounded">
                Ozempic इसी की नकल करता है
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.4} className="mt-12 bg-white p-8 rounded-3xl border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">GLP-1 क्या करता है?</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">1</span>
                <p className="text-slate-700">पेट से निकलने वाला हार्मोन है</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">2</span>
                <p className="text-slate-700">दिमाग को 'Full' होने का signal देता है</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">3</span>
                <p className="text-slate-700">पेट खाली होने की गति (digestion) धीमी करता है</p>
              </div>
            </div>
            <div className="flex-1 flex justify-center items-center py-8">
               {/* Animated SVG diagram representing Gut -> Brain connection */}
               <svg width="300" height="200" viewBox="0 0 300 200" className="overflow-visible">
                  {/* Path - Drawn first so it's behind everything */}
                  <path 
                    d="M60 130 C 60 80, 200 120, 200 70" 
                    stroke="#cbd5e1" 
                    strokeWidth="3" 
                    fill="none" 
                    strokeDasharray="6 4" 
                  />

                  {/* Brain Group */}
                  <g transform="translate(200, 40)">
                    {/* Glow effect */}
                    <circle cx="0" cy="0" r="35" fill="#fee2e2" className="animate-pulse" />
                    <circle cx="0" cy="0" r="30" fill="#fca5a5" className="opacity-30" />
                    
                    {/* Brain Icon - Centered */}
                    <Brain x={-16} y={-16} width={32} height={32} className="text-red-600" />
                    
                    {/* Label */}
                    <text x="0" y="50" textAnchor="middle" fontSize="14" fill="#991b1b" fontWeight="bold" style={{ textShadow: '0px 2px 4px rgba(255,255,255,0.8)' }}>
                      Brain (दिमाग)
                    </text>
                  </g>

                  {/* Gut Group */}
                  <g transform="translate(60, 160)">
                    {/* Glow effect */}
                    <circle cx="0" cy="0" r="35" fill="#e0f2fe" className="animate-pulse" style={{ animationDelay: '1s' }} />
                    <circle cx="0" cy="0" r="30" fill="#bae6fd" className="opacity-30" />
                    
                    {/* Custom Stomach Icon */}
                    <g transform="translate(-14, -14) scale(1.2)">
                       <path 
                         d="M12 4C10 4 8 6 8 8C8 10 10 12 12 12C14 12 16 10 16 8C16 6 14 4 12 4ZM12 2C15.31 2 18 4.69 18 8C18 11.31 15.31 14 12 14C8.69 14 6 11.31 6 8C6 4.69 8.69 2 12 2ZM12 15C9 15 7 17 7 20C7 22 9 24 12 24C15 24 17 22 17 20C17 17 15 15 12 15Z" 
                         fill="currentColor" 
                         className="text-blue-600"
                       />
                       <path d="M9 7C9 5.34 10.34 4 12 4C13.66 4 15 5.34 15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-blue-600"/>
                       <path d="M9 20C9 21.66 10.34 23 12 23C13.66 23 15 21.66 15 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-blue-600"/>
                    </g>
                    
                    {/* Label */}
                    <text x="0" y="50" textAnchor="middle" fontSize="14" fill="#075985" fontWeight="bold" style={{ textShadow: '0px 2px 4px rgba(255,255,255,0.8)' }}>
                      Gut (पेट)
                    </text>
                  </g>

                  {/* Animated Signal Particle */}
                  <motion.circle 
                    r="6" 
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth="2"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      repeatDelay: 0.5
                    }}
                    style={{ 
                      offsetPath: "path('M60 130 C 60 80, 200 120, 200 70')",
                      offsetRotate: "auto"
                    }}
                  />
                  
                  {/* Label for Signal with Background to prevent overlap */}
                  <motion.g
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: [0, 1, 1, 0], y: [5, 0, 0, -5] }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.5 }}
                  >
                    <rect x="90" y="85" width="80" height="24" rx="12" fill="white" stroke="#10b981" strokeWidth="1" className="shadow-sm" />
                    <text x="130" y="101" textAnchor="middle" fontSize="11" fill="#059669" fontWeight="bold">
                      GLP-1 Signal
                    </text>
                  </motion.g>
               </svg>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
