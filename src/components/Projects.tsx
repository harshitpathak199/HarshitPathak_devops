import { motion } from "motion/react";
import { Github, ExternalLink, Box, Server, Terminal, Layers } from "lucide-react";

const projects = [
  {
    title: "End-to-End DevOps Pipeline",
    subtitle: "Flask App on AWS EKS",
    tech: ["Jenkins", "Docker", "AWS ECR", "Kubernetes (EKS)", "Prometheus", "Grafana", "Ansible"],
    description: "Built a complete CI/CD pipeline: GitHub Webhook → Jenkins build → Docker image → AWS ECR → Kubernetes deployment on EKS. Configured Prometheus and Grafana for server monitoring.",
    icon: <Layers />,
    github: "#",
    demo: "#",
    color: "from-blue-500/20 to-indigo-500/20"
  },
  {
    title: "Code Review Agent",
    subtitle: "Meta x Scaler Hackathon",
    tech: ["Python", "FastAPI", "Docker", "Groq API", "Hugging Face"],
    description: "Built an AI-powered code review agent with Dockerized deployment and automated inference workflows. Shipped within strict hackathon deadlines.",
    icon: <Terminal />,
    github: "#",
    demo: "#",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Email Triage Agent Pipeline",
    subtitle: "Automated Inference Pipeline",
    tech: ["Python", "FastAPI", "Docker", "Hugging Face Spaces"],
    description: "Designed and deployed automated inference pipelines with production debugging and deployment troubleshooting for LLM models.",
    icon: <Box />,
    github: "#",
    demo: "#",
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    title: "n8n Automation",
    subtitle: "WhatsApp Cloud API Lead System",
    tech: ["n8n", "Python", "Webhooks", "WhatsApp Cloud API"],
    description: "Built automation pipelines processing 100+ leads/day and reduced manual response times from ~30 mins to under 2 mins.",
    icon: <Server />,
    github: "#",
    demo: "#",
    color: "from-orange-500/20 to-red-500/20"
  }
];

export default function Projects() {
  return (
    <section className="bg-white py-32">
      <div className="section-container">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-charcoal/5 border border-charcoal/10 text-charcoal font-bold text-xs uppercase tracking-widest mb-6"
          >
            Showcase
          </motion.div>
          <motion.h2
            className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Engineering <span className="text-gold italic">Impact.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="relative group h-full"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass-card rounded-[2.5rem] p-10 h-full flex flex-col border border-charcoal/5 overflow-hidden group-hover:border-gold/50 transition-all duration-700 hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.2)]">
                
                {/* Background Glow */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color} blur-[100px] -mr-32 -mt-32 opacity-50 group-hover:opacity-100 transition-opacity duration-1000`} />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-charcoal text-gold flex items-center justify-center shadow-2xl">
                      {project.icon}
                    </div>
                    <div className="flex gap-4">
                      <a href={project.github} className="p-3 rounded-full hover:bg-gold hover:text-charcoal transition-all"><Github size={20} /></a>
                      <a href={project.demo} className="p-3 rounded-full hover:bg-gold hover:text-charcoal transition-all"><ExternalLink size={20} /></a>
                    </div>
                  </div>

                  <h3 className="text-3xl font-display font-bold mb-2 group-hover:text-gold transition-colors duration-500">
                    {project.title}
                  </h3>
                  <p className="text-gold font-bold text-sm uppercase tracking-widest mb-6">
                    {project.subtitle}
                  </p>
                  
                  <p className="text-charcoal/60 leading-relaxed text-lg mb-10 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-8 border-t border-charcoal/5">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-charcoal/5 text-charcoal/50 text-[10px] font-black uppercase tracking-widest border border-charcoal/5 group-hover:border-gold/20 group-hover:text-gold transition-all duration-500">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a href="#" className="inline-flex items-center gap-2 font-display font-bold text-xl hover:text-gold transition-colors">
            View All Architecture & Projects <ExternalLink size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
