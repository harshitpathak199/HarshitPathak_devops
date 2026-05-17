import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-charcoal text-off-white/40 py-20 border-t border-white/5">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold text-charcoal rounded flex items-center justify-center font-display font-black">HP</div>
              <span className="text-off-white font-display font-bold text-xl tracking-tighter">Harshit Pathak</span>
            </div>
            <p className="text-sm max-w-xs text-center md:text-left">
              Building next-gen cloud infrastructure & automating the future of digital engineering.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-10">
             <a href="#home" className="hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest">Home</a>
             <a href="#about" className="hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest">About</a>
             <a href="#projects" className="hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest">Work</a>
             <a href="#contact" className="hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest">Contact</a>
          </div>

          <div className="flex items-center gap-6">
             <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all"><Github size={20} /></a>
             <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all"><Linkedin size={20} /></a>
             <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all"><Mail size={20} /></a>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-black">
           <div>© {currentYear} ALL RIGHTS RESERVED.</div>
           <div className="flex items-center gap-2">
             BUILT WITH <Heart size={14} className="text-red-500 fill-red-500" /> REACT & DOCKER & DEVOPS
           </div>
        </div>
      </div>
    </footer>
  );
}
