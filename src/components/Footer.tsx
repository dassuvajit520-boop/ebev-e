import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="bg-[#FAFAF9] pt-12 md:pt-16 pb-8 px-6 border-t border-stone-200">
    <div className="max-w-7xl mx-auto">
      <div className="mb-12 md:mb-20">
        <p className="text-stone-500 font-medium mb-4 md:mb-6 text-base md:text-lg">Lets Work Together</p>
        <a href="mailto:robert@alison.com" className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-stone-900 hover:opacity-70 transition-opacity break-all">
          robert@alison.com
        </a>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-stone-200">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 text-sm font-medium text-stone-600">
          <Link to="/about" className="hover:text-stone-900 transition-colors">About</Link>
          <Link to="/services" className="hover:text-stone-900 transition-colors">Services</Link>
          <Link to="/testimonials" className="hover:text-stone-900 transition-colors">Testimonials</Link>
          <Link to="/contact" className="hover:text-stone-900 transition-colors">Contact</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors text-stone-600">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors text-stone-600">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition-colors text-stone-600">
            <Twitter className="w-4 h-4" />
          </a>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8 md:mt-12 text-xs text-stone-400 font-medium text-center md:text-left">
        <p>@copyright 2025</p>
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          <a href="#" className="hover:text-stone-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-stone-600 transition-colors">Terms & Condition</a>
        </div>
        <p>All rights reserved.</p>
      </div>
    </div>
  </footer>
);
