import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Metabolism } from './components/Metabolism';
import { Hormones } from './components/Hormones';
import { Medicines } from './components/Medicines';
import { SideEffects } from './components/SideEffects';
import { BMICalculator } from './components/BMICalculator';
import { EligibilityQuiz } from './components/EligibilityQuiz';
import { Lifestyle } from './components/Lifestyle';
import { Cost } from './components/Cost';
import { Myths } from './components/Myths';
import { Trust } from './components/Trust';
import { EmotionalSupport } from './components/EmotionalSupport';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <Hero />
      <div id="metabolism"><Metabolism /></div>
      <Hormones />
      <div id="medicines"><Medicines /></div>
      <SideEffects />
      <div id="bmi"><BMICalculator /></div>
      <EligibilityQuiz />
      <Lifestyle />
      <Cost />
      <Myths />
      <Trust />
      <EmotionalSupport />
      <div id="faq"><FAQ /></div>
      <Footer />
    </div>
  );
}
