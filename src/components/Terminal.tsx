import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal as TerminalIcon, X, Maximize2, Minus, ChevronRight } from "lucide-react";

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "Harshit Pathak Shell v1.0.4",
    "Type 'help' to see available commands.",
    ""
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const commands: Record<string, string | (() => void)> = {
    help: "Available commands: bio, skills, projects, contact, clear, exit",
    bio: "Harshit Pathak: B.Tech AI & Data Science | RHCSA Certified DevOps Engineer. Specialized in AWS, K8s, and automation.",
    skills: "Mastered: AWS, Docker, Kubernetes, Jenkins, Terraform, Ansible, Linux, Python, CI/CD.",
    projects: "Current focus: AI-powered Code Review agents & E2E EKS Pipelines.",
    contact: "Email: pathakharshitvns65@gmail.com | LinkedIn: /in/harshit-pathak-40671730b",
    clear: () => setHistory(["Harshit Pathak Shell v1.0.4", ""]),
    exit: () => setIsOpen(false),
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (!cmd) return;

    const newHistory = [...history, `user@harshit:~$ ${cmd}`];
    
    if (commands[cmd]) {
      const output = commands[cmd];
      if (typeof output === "function") {
        output();
        setInput("");
        return;
      } else {
        newHistory.push(output);
      }
    } else {
      newHistory.push(`Command not found: ${cmd}. Type 'help' for options.`);
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        className="fixed bottom-8 right-8 w-14 h-14 bg-charcoal text-gold rounded-full flex items-center justify-center shadow-2xl z-40 border border-gold/20 hover:scale-110 active:scale-95 transition-transform"
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ rotate: 10 }}
      >
        <TerminalIcon size={24} />
      </motion.button>

      {/* Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-8 w-[90vw] md:w-[500px] h-[400px] z-50 overflow-hidden rounded-2xl dark-glass border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
          >
            {/* Window Handle */}
            <div className="bg-white/10 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                <span className="ml-2 font-mono text-[10px] uppercase font-bold text-white/50 tracking-widest">harshit_bash — 80×24</span>
              </div>
              <div className="flex items-center gap-3">
                 <Minus size={14} className="text-white/30 cursor-pointer hover:text-white" />
                 <Maximize2 size={12} className="text-white/30 cursor-pointer hover:text-white" />
                 <X size={16} className="text-white/30 cursor-pointer hover:text-white" onClick={() => setIsOpen(false)} />
              </div>
            </div>

            {/* Terminal Body */}
            <div 
              ref={scrollRef}
              className="p-6 font-mono text-sm h-[calc(100%-100px)] overflow-y-auto scrollbar-hide text-gold/90"
            >
               {history.map((line, i) => (
                 <div key={i} className="mb-1 whitespace-pre-wrap">{line}</div>
               ))}
               <form onSubmit={handleCommand} className="flex items-center gap-2 mt-2">
                  <span className="text-green-400 font-bold shrink-0">user@harshit:~$</span>
                  <input 
                    autoFocus
                    className="bg-transparent border-none outline-none flex-grow text-white"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
               </form>
            </div>
            
            {/* Quick Suggestions Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/20 flex gap-2 overflow-x-auto scrollbar-hide">
               {['bio', 'skills', 'projects', 'help'].map(cmd => (
                 <button 
                  key={cmd}
                  onClick={() => setInput(cmd)}
                  className="px-3 py-1 rounded bg-white/5 text-[10px] font-bold text-white/40 hover:bg-gold/20 hover:text-gold transition-all"
                 >
                   {cmd}
                 </button>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
