import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { CTA } from '../components/CTA';
import { Link } from 'react-router-dom';

export const About = () => {
  return (
    <>
      <Navbar theme="light" />
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto bg-[#FAFAF9]">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <div className="flex items-center gap-2 font-bold mb-6 md:mb-8 text-stone-900">
              <Star className="w-4 h-4" /> About Me
            </div>
            <p className="text-lg md:text-xl leading-relaxed text-stone-600 mb-6 md:mb-8">
              With over 12 years of experience helping professionals land jobs at companies like Mobbies, Samsung, I specialize in career clarity, job search strategy, resume optimization, and interview mastery. Whether you're stuck in the wrong role or entering the job market fresh, I'll help you move forward with confidence.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-stone-600 mb-6 md:mb-8">
              My journey started when I realized how many talented people were being overlooked simply because they didn't know how to market themselves. Since then, I've dedicated my career to decoding the hiring process and sharing those secrets with my clients.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 bg-[#1C1917] hover:bg-black text-white px-6 py-3 rounded-full font-medium transition-colors group">
              Work With Me
              <div className="w-5 h-5 bg-white text-[#1C1917] rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6 md:mb-8 text-stone-900">
              I'm Your Career Growth Partner for Clarity, Confidence, and Results
            </h2>
            <div className="rounded-3xl overflow-hidden bg-stone-200 aspect-[4/3] w-full">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
                alt="About Robert" 
                className="w-full h-full object-cover" 
              />
            </div>
          </motion.div>
        </div>
      </section>
      <CTA />
    </>
  );
};
