import { motion } from "motion/react";
import { User, GraduationCap, MapPin, Briefcase, Cpu } from "lucide-react";

const infoItems = [
  { icon: <MapPin size={20} />, label: "Location", value: "Jaipur, Rajasthan, India" },
  { icon: <GraduationCap size={20} />, label: "Education", value: "B.Tech AI & Data Science" },
  { icon: <Cpu size={20} />, label: "Specialization", value: "Cloud Infrastructure & CI/CD" },
  { icon: <Briefcase size={20} />, label: "Interest", value: "System Reliability & Automation" },
];

export default function About() {
  return (
    <section className="bg-charcoal py-32 text-off-white overflow-hidden relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 blur-[150px] rounded-full -mr-64 -mt-64" />
      
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: About Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold font-bold text-xs uppercase tracking-widest mb-8"
            >
              Who I Am
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Bridge between <span className="text-gold italic">Code</span> & <span className="text-gold italic">Production.</span>
            </motion.h2>
            
            <motion.div 
              className="space-y-6 text-xl text-off-white/70 leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p>
                I'm a B.Tech AI & Data Science student with a deep fascination for the operational side of technology. While others focus solely on the "what", I focus on the <span className="text-off-white font-bold">"how"</span> and <span className="text-off-white font-bold">"where"</span>.
              </p>
              <p>
                As a <span className="text-gold font-bold underline decoration-gold/30 underline-offset-8">RHCSA-certified engineer</span>, I've hands-on experience in Linux administration, AWS cloud engineering, and multi-node Kubernetes deployments. I believe in the power of "Everything as Code".
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-8 mt-16">
              {infoItems.map((item, i) => (
                <motion.div 
                  key={item.label}
                  className="flex flex-col gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                >
                  <div className="flex items-center gap-2 text-gold">
                    {item.icon}
                    <span className="text-xs uppercase tracking-widest font-bold opacity-50">{item.label}</span>
                  </div>
                  <span className="text-lg font-medium">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Code Block / Visual */}
          <motion.div
            initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full" />
            <div className="relative dark-glass rounded-3xl p-8 border-white/10 shadow-2xl overflow-hidden group">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-3 h-3 rounded-full bg-red-500/50" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                 <div className="w-3 h-3 rounded-full bg-green-500/50" />
                 <div className="ml-4 px-3 py-1 rounded-md bg-white/5 font-mono text-[10px] text-white/30 uppercase tracking-widest">
                   harshit_pathak.yaml
                 </div>
              </div>
              
              <pre className="font-mono text-sm leading-relaxed text-gold/80 overflow-x-auto whitespace-pre-wrap">
{`version: "3.8"
services:
  harshit:
    role: "DevOps Engineer"
    skills:
      - CI_CD: ["Jenkins", "GH_Actions"]
      - Containers: ["Docker", "K8s"]
      - Cloud: ["AWS", "EC2", "EKS"]
      - Monitoring: ["Prometheus", "Grafana"]
    certifications:
      - RHCSA: "Certified"
    status: "Seeking Opportunities"
    location: "Jaipur, IN"
    automation_level: "maximum"
    passion: "Scalable Systems"
`}
              </pre>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Achievement Badge Overlay */}
            <motion.div
              className="absolute -bottom-10 -right-10 bg-off-white text-charcoal p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-2 border border-black/5"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-4xl font-display font-black text-gold">4+</div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-center leading-tight">Complex Pipelines<br/>Architected</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
