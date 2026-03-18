import { motion } from 'motion/react';
import { ArrowRight, Star, Send, RefreshCw, Mic, Target } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { CTA } from '../components/CTA';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <>
      <div className="bg-[#8C8279] text-white relative overflow-hidden">
        <Navbar theme="dark" />
        <div className="max-w-7xl mx-auto px-6 pt-8 md:pt-12 pb-24 md:pb-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl text-center md:text-left mx-auto md:mx-0"
            >
              <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 text-sm mb-6 font-medium">
                Career coaching
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
                Unlock the Career <br className="hidden sm:block"/><span className="italic font-serif font-light text-white/90">You Deserve</span>
              </h1>
              <p className="text-base sm:text-lg opacity-90 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
                Struggling to land your dream job or switch careers? I help professionals like you craft winning resumes, ace interviews, and build career confidence.
              </p>
              <Link to="/about" className="inline-flex items-center gap-3 bg-[#4A453E] hover:bg-[#3E3A34] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium transition-colors group mx-auto md:mx-0">
                Read My Full Story
                <div className="w-6 h-6 bg-white text-[#4A453E] rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>

              <div className="mt-16 md:mt-20">
                <p className="text-xs font-bold tracking-widest uppercase opacity-70 mb-6 text-center md:text-left">You may have seen me in:</p>
                <div className="flex items-center justify-center md:justify-start gap-6 sm:gap-8 opacity-80 grayscale flex-wrap">
                  <span className="font-bold flex items-center gap-1 text-sm sm:text-base"><div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-sm"></div> Notion</span>
                  <span className="font-bold flex items-center gap-1 text-sm sm:text-base"><div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full"></div> mailchimp</span>
                  <span className="font-bold flex items-center gap-1 text-sm sm:text-base">Airtable</span>
                  <span className="font-bold flex items-center gap-1 text-sm sm:text-base">GUMROAD</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] sm:h-[500px] md:h-[600px] w-full max-w-md mx-auto md:max-w-none mt-8 md:mt-0"
            >
              <div className="absolute bottom-0 right-0 w-[90%] md:w-[90%] h-full z-10 mx-auto left-0 md:left-auto" style={{ maskImage: 'linear-gradient(to top, transparent 0%, black 20%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%)' }}>
                 <img 
                   src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop" 
                   alt="Robert Alison" 
                   className="w-full h-full object-cover object-top rounded-b-none rounded-t-[40px]" 
                 />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute bottom-1/3 right-0 md:-right-6 bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 rounded-2xl z-20 flex items-center gap-3 sm:gap-4 shadow-xl scale-90 sm:scale-100 origin-right"
              >
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#8C8279] object-cover" />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#8C8279] object-cover" />
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop" className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#8C8279] object-cover" />
                </div>
                <p className="text-xs sm:text-sm font-medium leading-tight max-w-[100px] sm:max-w-[120px]">10K+ Careers Transformed & Counting</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-8 sm:bottom-12 left-0 md:-left-12 bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 rounded-2xl z-20 shadow-xl max-w-[200px] sm:max-w-[240px] scale-90 sm:scale-100 origin-left"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 rounded-full flex items-center justify-center mb-2 sm:mb-3">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 text-white fill-white" />
                </div>
                <p className="text-xs sm:text-sm font-medium leading-tight">90% of learners report improved career readiness after using Coach.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-b md:bg-gradient-to-l from-black/10 to-transparent pointer-events-none"></div>
      </div>

      <section className="py-16 md:py-24 px-6 bg-[#F5F5F4]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-4 tracking-tight">Can you relate these?</h2>
            <p className="text-stone-500 text-base sm:text-lg">You're not alone. If any of these sound familiar, career coaching can help.</p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: <Send className="w-5 h-5 text-stone-800" />,
                title: "You're tired of sending out resumes and hearing crickets",
                desc: "You've applied to dozens of jobs, yet your inbox remains empty. No interviews. No feedback. You're beginning to wonder what you're doing wrong — or if anyone's even reading your resume."
              },
              {
                icon: <RefreshCw className="w-5 h-5 text-stone-800" />,
                title: "You feel lost switching careers or re-entering the workforce",
                desc: "Whether you're pivoting into a new field or returning after a break, everything feels overwhelming. You're unsure how to position yourself or where to even begin."
              },
              {
                icon: <Mic className="w-5 h-5 text-stone-800" />,
                title: "You freeze during interviews and forget what to say",
                desc: "You know you're capable — but interviews make you nervous. You stumble over words, forget key points, and walk away feeling frustrated."
              },
              {
                icon: <Target className="w-5 h-5 text-stone-800" />,
                title: "You know you deserve better — but don't know where to start",
                desc: "You're stuck in a job that drains you, or you're unemployed and feeling unsure. You crave direction, strategy, and someone to help you take the next step confidently."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  {item.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-stone-900 leading-snug">{item.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};
