import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Send } from 'lucide-react';

export const Contact = () => {
  return (
    <>
      <Navbar theme="light" />
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto bg-[#FAFAF9]">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 mb-6 tracking-tight">Let's Work Together</h1>
            <p className="text-lg text-stone-600 mb-12">Ready to take the next step in your career? Fill out the form below or book a free strategy call to see how we can work together.</p>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-2">Email</p>
                <a href="mailto:robert@alison.com" className="text-xl text-stone-600 hover:text-stone-900 transition-colors">robert@alison.com</a>
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-2">Location</p>
                <p className="text-xl text-stone-600">San Francisco, CA (Remote Worldwide)</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-stone-100"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-stone-900 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-900 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-900 mb-2">How can I help you?</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50" placeholder="Tell me about your career goals..."></textarea>
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-[#1C1917] hover:bg-black text-white px-6 py-4 rounded-xl font-medium transition-colors">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
};
