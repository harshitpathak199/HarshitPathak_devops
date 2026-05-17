import { motion } from "motion/react";
import { Cloud, Container, Terminal, Monitor, Cpu, PenTool, Database, Code } from "lucide-react";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Cloud & DevOps",
    icon: <Cloud size={24} />,
    skills: ["AWS (EC2, IAM, S3, ECR, EKS)", "Linux Server Deployment", "Nginx", "CI/CD Pipelines"],
  },
  {
    title: "Containers",
    icon: <Container size={24} />,
    skills: ["Docker (Dockerfile, Build, Registry)", "Kubernetes (EKS, Deployment)", "Orchestration"],
  },
  {
    title: "CI/CD & Monitoring",
    icon: <Monitor size={24} />,
    skills: ["Jenkins (Webhook Pipelines)", "GitHub Actions", "Prometheus & Grafana"],
  },
  {
    title: "Automation",
    icon: <Settings size={24} />,
    skills: ["Ansible Playbooks", "Bash / Shell Scripting", "n8n Workflow Automation"],
  },
  {
    title: "Programming",
    icon: <Code size={24} />,
    skills: ["Python", "C", "C++", "Java", "JavaScript", "HTML/CSS"],
  },
  {
    title: "Tools & Design",
    icon: <PenTool size={24} />,
    skills: ["Git & GitHub", "Docker", "Jenkins", "Kubernetes", "Figma"],
  },
];

function Settings({ size }: { size: number }) {
  return <Cpu size={size} />;
}

export default function Skills() {
  return (
    <section className="bg-off-white py-32">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold font-bold text-xs uppercase tracking-widest mb-6"
            >
              Expertise
            </motion.div>
            <motion.h2
              className="text-5xl md:text-6xl font-display font-bold tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Technical <span className="text-gold italic">Stack</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-lg text-charcoal/60 max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A comprehensive overview of my technical capabilities across the DevOps and soft-cloud spectrum.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              className="glass-card p-8 rounded-3xl group hover:bg-charcoal transition-all duration-700 hover:shadow-2xl hover:shadow-gold/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-charcoal transition-colors duration-500">
                {category.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-6 group-hover:text-off-white transition-colors duration-500">{category.title}</h3>
              
              <ul className="space-y-4">
                {category.skills.map((skill, si) => (
                  <li key={skill} className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                       <span className="text-sm font-semibold opacity-70 group-hover:text-off-white group-hover:opacity-100 transition-all duration-500">{skill}</span>
                    </div>
                  </li>
                ))}
              </ul>
              
              {/* Decorative progress bar at bottom */}
              <div className="mt-10 h-1 w-full bg-charcoal/5 group-hover:bg-white/10 rounded-full overflow-hidden">
                 <motion.div 
                   className="h-full bg-gold"
                   initial={{ width: 0 }}
                   whileInView={{ width: "85%" }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                 />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
