import { motion } from "motion/react";
import { Briefcase, Calendar, GraduationCap, Award, ChevronRight } from "lucide-react";

const experience = [
  {
    title: "Game Development Intern",
    company: "TechFore",
    period: "June 2025 – Aug 2025",
    desc: "Developed 2D/3D game mechanics using Unity Engine (C#); worked on scene management, physics, and deployment workflows for Windows/Android platforms."
  },
  {
    title: "Social Media Executive",
    company: "Natkhat Media Pvt. Ltd.",
    period: "Sep 2023 – Sep 2024",
    desc: "Managed multiple brand accounts; designed marketing creatives and grew engagement metrics across platforms."
  },
  {
    title: "Freelance Automation & Design",
    company: "Self-Employed",
    period: "Ongoing",
    desc: "Built n8n pipelines cutting manual follow-up effort by ~80% for multiple clients."
  }
];

const certs = [
  { name: "RHCSA - Red Hat Inc.", highlighted: true },
  { name: "AWS Educate: GenAI", highlighted: false },
  { name: "MongoDB University Cert", highlighted: false },
];

const achievements = [
  "Semi-finalist – Eureka 2025, IIT Bombay",
  "Meta x Scaler Hackathon Participant",
];

export default function Experience() {
  return (
    <section className="bg-charcoal py-32 text-off-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -translate-x-1/2" />
      
      <div className="section-container">
        <div className="grid lg:grid-cols-3 gap-20">
          
          {/* Left: Experience Timeline */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold font-bold text-xs uppercase tracking-widest mb-10"
            >
              Career Path
            </motion.div>
            
            <motion.h2
              className="text-5xl font-display font-bold mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Professional <span className="text-gold italic">Journey.</span>
            </motion.h2>

            <div className="space-y-12">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.title}
                  className="relative pl-12 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  {/* Timeline Line */}
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 group-last:bg-transparent">
                     <motion.div 
                       className="absolute top-0 left-[-2px] w-[5px] h-0 bg-gold"
                       whileInView={{ h: "100%" }}
                       viewport={{ once: true }}
                       transition={{ duration: 1, delay: i * 0.2 }}
                     />
                  </div>
                  
                  {/* Icon Node */}
                  <div className="absolute left-[-12px] top-1 w-6 h-6 rounded-full bg-charcoal border-2 border-white/20 group-hover:border-gold transition-colors duration-500 flex items-center justify-center z-10">
                     <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-gold transition-colors duration-500" />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                     <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{exp.title}</h3>
                     <span className="flex items-center gap-2 text-gold/50 font-mono text-sm">
                       <Calendar size={14} /> {exp.period}
                     </span>
                  </div>
                  
                  <div className="text-lg font-display text-white/50 mb-4">{exp.company}</div>
                  <p className="text-off-white/40 leading-relaxed font-light">
                    {exp.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Area: Certs & Achievements */}
          <div className="space-y-16">
            {/* Certifications */}
            <div>
               <h3 className="text-xl uppercase tracking-widest font-black mb-8 flex items-center gap-3">
                 <Award className="text-gold" /> Certifications
               </h3>
               <div className="flex flex-col gap-4">
                 {certs.map((cert) => (
                   <motion.div 
                     key={cert.name}
                     className={`p-6 rounded-2xl border transition-all duration-500 flex items-center justify-between ${
                       cert.highlighted 
                       ? "bg-gold/10 border-gold shadow-[0_0_20px_rgba(212,175,55,0.1)]" 
                       : "bg-white/5 border-white/10 hover:border-gold/30"
                     }`}
                     whileHover={{ x: 10 }}
                   >
                     <span className={`font-bold ${cert.highlighted ? "text-gold" : "text-white/70"}`}>{cert.name}</span>
                     <ChevronRight size={16} className={cert.highlighted ? "text-gold" : "text-white/20"} />
                   </motion.div>
                 ))}
               </div>
            </div>

            {/* Achievements */}
            <div>
               <h3 className="text-xl uppercase tracking-widest font-black mb-8 flex items-center gap-3">
                 <Award className="text-gold" /> Achievements
               </h3>
               <div className="space-y-6">
                  {achievements.map((item, i) => (
                    <motion.div 
                      key={item}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                       <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                       <span className="text-lg text-white/60 font-display leading-tight">{item}</span>
                    </motion.div>
                  ))}
               </div>
            </div>

            {/* Education Summary */}
            <div className="dark-glass p-8 rounded-3xl border-white/5">
               <div className="flex items-center gap-3 mb-4 text-gold">
                  <GraduationCap size={24} />
                  <span className="font-bold uppercase tracking-widest text-xs">Education</span>
               </div>
               <div className="font-display font-bold text-xl mb-1 italic">B.Tech – AI & Data Science</div>
               <div className="text-white/40 text-sm">Arya College of Engineering & IT</div>
               <div className="text-gold/50 text-[10px] font-mono mt-4">CLASS OF 2027</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
