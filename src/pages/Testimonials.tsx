import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { CTA } from '../components/CTA';

export const Testimonials = () => {
  return (
    <>
      <Navbar theme="light" />
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto bg-[#FAFAF9]">
        <div className="grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:sticky md:top-24"
          >
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-4 md:mb-6 text-stone-900 tracking-tight">Real Results from Real People</h2>
            <p className="text-stone-500 mb-8 md:mb-12 text-base sm:text-lg">Professionals just like you have found clarity, confidence, and career success through personalized coaching.</p>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors">
                <ChevronLeft className="w-5 h-5 text-stone-400" />
              </button>
              <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#1C1917] flex items-center justify-center hover:bg-black transition-colors">
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>
          
          <div className="space-y-6">
            {[
              {
                quote: "I felt trapped in a toxic job for 4 years. Within just 4 weeks of coaching, I landed 3 interviews and secured a higher-paying remote role that fits my lifestyle.",
                name: "Roberta D",
                role: "UX Designer",
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
              },
              {
                quote: "Your resume advice completely changed my approach. I went from getting zero responses to landing multiple interviews—and for the first time, I could confidently explain my strengths and value.",
                name: "James K.",
                role: "Marketing Manager",
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
              },
              {
                quote: "The mock interviews were a game changer. I used to freeze up, but Robert gave me frameworks that made me feel prepared for anything they threw at me.",
                name: "Sarah L.",
                role: "Product Manager",
                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#F5F5F4] p-6 sm:p-8 md:p-12 rounded-3xl relative"
              >
                <div className="absolute top-4 right-6 md:top-8 md:right-8 text-6xl md:text-8xl text-stone-200 font-serif leading-none">"</div>
                <div className="flex items-center gap-1 mb-6 md:mb-8">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 md:w-5 md:h-5 fill-stone-800 text-stone-800" />
                  ))}
                </div>
                <p className="text-lg sm:text-xl md:text-2xl font-medium mb-8 md:mb-10 relative z-10 text-stone-800 leading-relaxed">{item.quote}</p>
                <div className="flex items-center gap-4">
                  <img src={item.img} alt={item.name} className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-stone-900 text-sm md:text-base">{item.name}</p>
                    <p className="text-xs md:text-sm text-stone-500">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
