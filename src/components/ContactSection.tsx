import React from 'react';
import { Mail, MessageCircle, Instagram, ArrowRight, ChevronDown } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-[#0a0a0a] py-24 px-6 md:px-12 lg:px-24 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left Column */}
        <div className="flex flex-col justify-center space-y-10">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white font-headline leading-[1.1] tracking-tight">
              Let's Build <br /> Something <span className="text-[#FF6B00]">Great.</span>
            </h2>
            <p className="text-white/50 text-lg md:text-xl font-body max-w-md leading-relaxed">
              Ready to transform your digital presence? We'd love to hear about your project.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {/* Email Card */}
            <a href="mailto:pulserenders@gmail.com" className="group flex items-center justify-between p-6 rounded-2xl bg-[#141414] border border-white/5 hover:border-[#FF6B00]/50 transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#FF6B00]/10 transition-colors">
                  <Mail className="w-5 h-5 text-white/70 group-hover:text-[#FF6B00] transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-body">Drop us an email</div>
                  <div className="text-white font-medium">pulserenders@gmail.com</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-[#FF6B00] group-hover:translate-x-1 transition-all" />
            </a>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="https://wa.me/919305227722" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-5 rounded-2xl bg-[#141414] border border-white/5 hover:border-[#FF6B00]/50 transition-all duration-300">
                <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:text-[#FF6B00] transition-colors" />
                <span className="text-white/80 font-medium group-hover:text-white transition-colors">WhatsApp</span>
              </a>
              <a href="https://www.instagram.com/pulesrenders?igsh=NW91NXB5cHcwb3Vh" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-5 rounded-2xl bg-[#141414] border border-white/5 hover:border-[#FF6B00]/50 transition-all duration-300">
                <Instagram className="w-5 h-5 text-[#E1306C] group-hover:text-[#FF6B00] transition-colors" />
                <span className="text-white/80 font-medium group-hover:text-white transition-colors">Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="bg-[#121212] border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00]/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-body">Your Name <span className="text-[#FF6B00]">*</span></label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-all font-body"
                />
              </div>
              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-body">Email Address <span className="text-[#FF6B00]">*</span></label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-all font-body"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Service */}
              <div className="space-y-2 relative">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-body">Service</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-4 text-white appearance-none focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-all font-body cursor-pointer">
                    <option value="" disabled className="text-white/20">Select a service...</option>
                    <option value="3d">3D Modeling</option>
                    <option value="vfx">VFX Design</option>
                    <option value="motion">Motion Graphics</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                </div>
              </div>
              {/* Subject */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-body">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project brief" 
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-all font-body"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/40 font-body">Message <span className="text-[#FF6B00]">*</span></label>
              <textarea 
                rows={4}
                placeholder="Tell us about your project — timeline, goals, references..." 
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-all font-body resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button className="group w-full bg-[#FF6B00] hover:bg-[#FF8A00] text-white font-medium py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-4">
              Send Message
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
