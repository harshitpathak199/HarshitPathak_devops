import { motion } from "motion/react";
import { ArrowRight, FileText, Download, Github, Linkedin, Mail } from "lucide-react";

const techBadges = [
  { name: "AWS", color: "bg-[#FF9900]" },
  { name: "Docker", color: "bg-[#2496ED]" },
  { name: "Kubernetes", color: "bg-[#326CE5]" },
  { name: "Jenkins", color: "bg-[#D24939]" },
  { name: "Linux", color: "bg-[#FCC624] text-charcoal" },
  { name: "Terraform", color: "bg-[#7B42BC]" },
  { name: "GitHub Actions", color: "bg-[#2088FF]" },
];

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      <div className="section-container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold font-bold text-xs uppercase tracking-widest mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            Available for New Opportunities
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Engineering <span className="text-gold">Scalable</span> Cloud Infrastructure
          </motion.h1>
          
          <motion.p 
            className="text-xl text-charcoal/70 max-w-lg mb-10 leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            I'm <span className="text-charcoal font-bold">Harshit Pathak</span>. Building robust CI/CD pipelines, automating infrastructure, and mastering cloud-native ecosystems to drive reliable deployments.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a 
              href="#projects"
              className="group bg-charcoal text-off-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-gold hover:scale-105 transition-all duration-300 shadow-xl shadow-charcoal/10"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </a>
            <button 
              className="bg-white text-charcoal border border-charcoal/10 px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-beige hover:border-charcoal transition-all duration-300"
            >
              <Download size={18} />
              Resume
            </button>
          </motion.div>

          <motion.div 
            className="flex gap-6 mt-12 text-charcoal/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a href="https://github.com" target="_blank" className="hover:text-gold transition-colors"><Github size={24} /></a>
            <a href="https://linkedin.com/in/harshit-pathak-40671730b" target="_blank" className="hover:text-gold transition-colors"><Linkedin size={24} /></a>
            <a href="mailto:pathakharshitvns65@gmail.com" className="hover:text-gold transition-colors"><Mail size={24} /></a>
          </motion.div>
        </motion.div>

        {/* Right Content - Visual Representation */}
        <div className="relative h-[500px] flex items-center justify-center">
          <div className="absolute inset-0 bg-gold/5 rounded-full blur-[100px] animate-pulse" />
          
          {/* Main Hero Visual (Profile Placeholder + Tech Circle) */}
          <motion.div 
            className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-2 border-dashed border-charcoal/10 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
             <div className="w-full h-full rounded-full bg-beige/50 backdrop-blur-sm p-4 overflow-hidden border-4 border-white shadow-2xl relative">
                {/* Profile Placeholder SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-20">
                  <path d="M50 30c-10 0-18 8-18 18s8 18 18 18 18-8 18-18-8-18-18-18zM50 70c-20 0-35 15-35 30h70c0-15-15-30-35-30z" fill="currentColor" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display font-black text-6xl text-charcoal/10 uppercase italic select-none pointer-events-none">
                  DevOps
                </div>
             </div>

             {/* Floating Badges */}
             {techBadges.map((badge, i) => {
               const angle = (i / techBadges.length) * 2 * Math.PI;
               const radius = 220; // radius of orbit
               const x = Math.cos(angle) * (radius * (window.innerWidth < 1024 ? 0.7 : 1));
               const y = Math.sin(angle) * (radius * (window.innerWidth < 1024 ? 0.7 : 1));

               return (
                 <motion.div
                  key={badge.name}
                  className={`absolute px-4 py-2 rounded-lg font-bold text-xs shadow-lg flex items-center gap-2 text-white ${badge.color}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: x,
                    y: y,
                  }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  transition={{ 
                    delay: 1 + (i * 0.1),
                    x: {
                      duration: 3 + i,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    },
                    y: {
                      duration: 2.5 + i,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }
                  }}
                 >
                   {badge.name}
                 </motion.div>
               );
             })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
