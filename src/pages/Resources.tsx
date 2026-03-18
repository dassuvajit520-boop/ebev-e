import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { CTA } from '../components/CTA';
import { Send, Target, CheckCircle2 } from 'lucide-react';

export const Resources = () => {
  return (
    <>
      <Navbar theme="light" />
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto bg-[#FAFAF9]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 mb-6 tracking-tight">Free Career Resources</h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">Download my free guides and templates to kickstart your job search and interview preparation today.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Send className="w-6 h-6 text-stone-800" />,
              title: "The Ultimate Resume Template",
              desc: "A proven layout that passes ATS systems and catches recruiters' eyes."
            },
            {
              icon: <Target className="w-6 h-6 text-stone-800" />,
              title: "Interview Prep Checklist",
              desc: "Everything you need to do 24 hours before your big interview."
            },
            {
              icon: <CheckCircle2 className="w-6 h-6 text-stone-800" />,
              title: "LinkedIn Optimization Guide",
              desc: "Step-by-step instructions to make your profile stand out."
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-stone-900">{item.title}</h3>
              <p className="text-stone-500 mb-8 flex-grow">{item.desc}</p>
              <button className="w-full py-3 rounded-full border border-stone-300 hover:bg-stone-100 transition-colors font-medium text-stone-900">
                Download Free
              </button>
            </motion.div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
};
