import { motion } from 'motion/react';
import { Target, CheckCircle2, Mic, Send, Star } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { CTA } from '../components/CTA';

export const Services = () => {
  return (
    <>
      <Navbar theme="light" />
      <section className="bg-[#1C1917] text-white">
        <div className="grid md:grid-cols-2">
          <div className="h-[300px] sm:h-[400px] md:h-auto relative">
            <img 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1000&auto=format&fit=crop" 
              alt="Coaching Session" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="p-8 sm:p-12 md:p-16 lg:p-24 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">What You'll Get From Career Coaching</h2>
              <p className="text-stone-400 mb-8 md:mb-12 text-base sm:text-lg">Gain the clarity, confidence, and tools you need to land the job you truly deserve.</p>
              
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-12">
                {[
                  {
                    icon: <Target className="w-5 h-5" />,
                    title: "Career Clarity",
                    desc: "Discover the roles that align with your values, strengths, and long-term goals.",
                    highlight: "Perfect for you if: you feel stuck, lost, or unsure what career."
                  },
                  {
                    icon: <CheckCircle2 className="w-5 h-5" />,
                    title: "LinkedIn Makeover",
                    desc: "Craft a compelling personal brand that stands out to recruiters.",
                    highlight: "Great if you've been applying but not getting interviews."
                  },
                  {
                    icon: <Mic className="w-5 h-5" />,
                    title: "Interview Preparation",
                    desc: "Get real-time practice and expert feedback to master any interview.",
                    highlight: "Ideal if interviews make you freeze or ramble."
                  },
                  {
                    icon: <Send className="w-5 h-5" />,
                    title: "Job Search Strategy",
                    desc: "Find the right jobs, apply effectively, and follow up like a pro.",
                    highlight: "For those overwhelmed by job boards or applying blindly."
                  }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-3 font-bold mb-3 text-base sm:text-lg">
                      {item.icon} {item.title}
                    </div>
                    <p className="text-sm text-stone-400 mb-3 sm:mb-4 leading-relaxed">{item.desc}</p>
                    <p className="text-xs text-stone-300 flex items-start gap-2 leading-tight">
                      <Star className="w-3 h-3 mt-0.5 shrink-0" /> {item.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
