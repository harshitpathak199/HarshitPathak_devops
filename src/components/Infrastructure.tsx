import { motion } from "motion/react";
import { GitBranch, GitCommit, Database, Cloud, Share2, Activity, Server, Settings } from "lucide-react";

export default function Infrastructure() {
  const steps = [
    { icon: <GitCommit />, label: "Developer Push", id: "dev" },
    { icon: <GitBranch />, label: "GitHub Repo", id: "repo" },
    { icon: <Settings />, label: "GH Actions CI/CD", id: "cicd" },
    { icon: <Database />, label: "Docker Build", id: "docker" },
    { icon: <Cloud />, label: "AWS Cloud", id: "aws" },
    { icon: <Server />, label: "Kubernetes / EC2", id: "k8s" },
    { icon: <Activity />, label: "Monitoring", id: "monitoring" },
  ];

  return (
    <section className="bg-white py-32 overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold font-bold text-xs uppercase tracking-widest mb-6"
          >
            Engineering Excellence
          </motion.div>
          <motion.h2
            className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Infrastructure <span className="text-gold">Architecture</span>
          </motion.h2>
          <motion.p
            className="text-lg text-charcoal/60 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A visualization of the modern DevOps lifecycle I implement for production-grade scalability and reliability.
          </motion.p>
        </div>

        {/* Animated Architecture Diagram */}
        <div className="relative mt-20">
          {/* Connecting Lines Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-charcoal/5 -translate-y-1/2 z-0" />
          
          <div className="flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                className="flex flex-col items-center group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                {/* Node */}
                <motion.div 
                  className="w-20 h-20 rounded-2xl bg-white border border-charcoal/10 flex items-center justify-center text-charcoal shadow-lg group-hover:bg-charcoal group-hover:text-gold group-hover:border-gold transition-all duration-500 mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="text-current group-hover:scale-125 transition-transform duration-500">
                    {step.icon}
                  </div>
                </motion.div>

                {/* Label */}
                <div className="text-center">
                  <span className="block text-xs uppercase font-black tracking-widest text-charcoal/30 mb-1">Step 0{i + 1}</span>
                  <span className="block font-bold text-sm text-charcoal leading-tight">{step.label}</span>
                </div>

                {/* Vertical Line for Mobile */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden w-px h-12 bg-charcoal/10 mt-6" />
                )}

                {/* Animated Particles between Nodes */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[85%] w-[130%] pointer-events-none">
                    <motion.div 
                      className="h-1 bg-gold/30 rounded-full"
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.8 }}
                    />
                    <motion.div
                      className="absolute top-1/2 -content-[*] w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_#D4AF37] -translate-y-1/2"
                      animate={{ 
                        left: ["0%", "100%"],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity, 
                        ease: "linear",
                        delay: i * 0.15 + 0.5
                      }}
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Infrastructure Metrics Overlay Card */}
          <motion.div 
            className="mt-32 max-w-4xl mx-auto dark-glass p-8 rounded-3xl grid md:grid-cols-3 gap-8 text-center border-white/5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
               <div className="text-gold font-mono text-3xl font-bold">99.9%</div>
               <div className="text-xs uppercase tracking-widest font-bold text-white/50">Uptime Stability</div>
            </div>
            <div className="border-x border-white/10 space-y-2 py-4 md:py-0">
               <div className="text-gold font-mono text-3xl font-bold">&lt; 2min</div>
               <div className="text-xs uppercase tracking-widest font-bold text-white/50">Lead Response Time</div>
            </div>
            <div className="space-y-2">
               <div className="text-gold font-mono text-3xl font-bold">Automated</div>
               <div className="text-xs uppercase tracking-widest font-bold text-white/50">End-to-End Delivery</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
