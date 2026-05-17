import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    { icon: <Mail />, label: "Email", value: "pathakharshitvns65@gmail.com", href: "mailto:pathakharshitvns65@gmail.com" },
    { icon: <Phone />, label: "Phone", value: "+91 6307713384", href: "tel:+916307713384" },
    { icon: <Linkedin />, label: "LinkedIn", value: "harshit-pathak-40671730b", href: "https://linkedin.com/in/harshit-pathak-40671730b" },
    { icon: <Github />, label: "GitHub", value: "harshit-devops", href: "#" },
  ];

  return (
    <section className="bg-white py-32">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          
          {/* Left: Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold font-bold text-xs uppercase tracking-widest mb-6"
            >
              Get In Touch
            </motion.div>
            <motion.h2
              className="text-6xl font-display font-bold tracking-tight mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Let's <span className="text-gold italic">Connect.</span>
            </motion.h2>
            <motion.p
              className="text-xl text-charcoal/60 mb-16 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I'm currently seeking placement opportunities for DevOps and Cloud Engineering roles. Feel free to reach out for collaborations or inquiries.
            </motion.p>

            <div className="space-y-8">
               {contactInfo.map((info, i) => (
                 <motion.a
                   key={info.label}
                   href={info.href}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center gap-6 p-6 rounded-3xl group hover:bg-beige transition-all duration-500 border border-transparent hover:border-gold/20"
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                 >
                   <div className="w-14 h-14 rounded-2xl bg-charcoal text-gold flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6">
                     {info.icon}
                   </div>
                   <div>
                     <div className="text-[10px] uppercase tracking-widest font-black text-charcoal/30 mb-1">{info.label}</div>
                     <div className="text-lg font-bold text-charcoal group-hover:text-gold transition-colors">{info.value}</div>
                   </div>
                 </motion.a>
               ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-gold/10 pointer-events-none">
               <Send size={120} />
            </div>

            <form className="relative z-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                     <label className="text-sm font-bold uppercase tracking-widest text-charcoal/50 ml-1">Name</label>
                     <input 
                       type="text" 
                       placeholder="Enter your name"
                       className="w-full px-6 py-4 rounded-xl border border-charcoal/5 bg-charcoal/[0.02] focus:bg-white focus:border-gold outline-none transition-all placeholder:text-charcoal/20"
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-sm font-bold uppercase tracking-widest text-charcoal/50 ml-1">Email</label>
                     <input 
                       type="email" 
                       placeholder="email@example.com"
                       className="w-full px-6 py-4 rounded-xl border border-charcoal/5 bg-charcoal/[0.02] focus:bg-white focus:border-gold outline-none transition-all placeholder:text-charcoal/20"
                     />
                  </div>
               </div>
               <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-charcoal/50 ml-1">Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-6 py-4 rounded-xl border border-charcoal/5 bg-charcoal/[0.02] focus:bg-white focus:border-gold outline-none transition-all placeholder:text-charcoal/20 resize-none"
                  />
               </div>
               <button className="w-full py-5 bg-charcoal text-off-white font-display font-black text-xl rounded-xl hover:bg-gold transition-all duration-300 shadow-xl shadow-charcoal/20 active:scale-[0.98] flex items-center justify-center gap-3">
                 SEND MESSAGE <Send size={20} />
               </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
