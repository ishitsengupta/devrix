"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, Gamepad2, Code2, Box, Terminal, 
  Disc, Mail, Zap, MonitorPlay, Layers, Cpu, Globe
} from "lucide-react";
import { FaGithub, FaXTwitter, FaYoutube } from "react-icons/fa6";

// --- MOCK DATA ---

const TEAM = [
  { name: "Munaf", role: "Asset Managing and Developer", bio: "Obsessed with liminal spaces and environmental storytelling.", game: "Hollow Knight", skills: ["Game Design", "Narrative", "Level Art"], color: "from-primary/20 to-transparent" },
  { name: "Krish", role: "Developer", bio: "Turning coffee into highly optimized C++ chaos.", game: "Doom Eternal", skills: ["C#", "Unity", "Systems"], color: "from-secondary/20 to-transparent" },
  { name: "Praveen", role: "Developer and VFX Manager", bio: "Making things glow, explode, and look ridiculously expensive.", game: "God Of War", skills: ["C#", "Unity", "Systems"], color: "from-primary/20 to-transparent" },
  { name: "Aditya", role: "3D Design", bio: "Sculpting digital nightmares and beautiful horrors.", game: "Bloodborne", skills: ["Shaders", "Niagara", "Blender"], color: "from-secondary/20 to-transparent" },
  { name: "Ishit", role: "Game Mechanics", bio: "If it's working do NOT fucking touch it.", game: "VS-Code", skills: ["C#", "Unity", "Systems"], color: "from-primary/20 to-transparent" },
];

const TIMELINE = [
  { year: "2023", title: "The Delusion Begins", desc: "5 Unemployed niggas, one VC" },
  { year: "2025", title: "Project 'Rail Neer' Proto", desc: "First playable prototype. 90% bugs, 10% pure adrenaline." },
  { year: "2026+", title: "Alpha Release?", desc: "First functional close alpha release for our community" },
];

const TECH_STACK = [
  { name: "Unity", icon: Gamepad2 },
  { name: "Blender", icon: Box },
  { name: "C++", icon: Terminal },
  { name: "C#", icon: Code2 },
  { name: "GitHub", icon: FaGithub },
];

// --- COMPONENTS ---

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/30 selection:text-white">
      {/* Background Noise & Grid */}
      <div className="bg-noise" />
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 opacity-20 bg-grid-pattern" />

      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-[100] flex items-center justify-center mix-blend-screen"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "rgba(124, 58, 237, 0.1)" : "transparent",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      >
        <div className="w-1 h-1 bg-secondary rounded-full" />
      </motion.div>

      {/* Ambient Mouse Glow */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(124, 58, 237, 0.08), transparent 40%)`
        }}
      />

      {/* HERO SECTION */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-sm font-medium tracking-widest text-muted uppercase">Studio Establishment</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-text to-muted drop-shadow-[0_0_40px_rgba(124,58,237,0.3)]">
            DEV<span className="text-primary">RIX</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted font-light tracking-wide">
            "Five devs. Infinite delusion."
          </p>
        </motion.div>

        <motion.div 
          className="absolute bottom-12 flex flex-col items-center gap-4 text-muted/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs tracking-[0.2em] uppercase">Scroll to descend</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Our <span className="text-secondary">Worlds</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Game Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl overflow-hidden bg-surface border border-white/10 hover:border-primary/50 transition-colors duration-500"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10" />
            <div className="h-80 w-full bg-surface relative overflow-hidden">
               {/* Placeholder for game banner */}
               <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transform ease-out" />
            </div>
            
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <div className="text-xs font-bold tracking-widest text-secondary mb-2 uppercase flex items-center gap-2">
                    <Zap className="w-4 h-4" /> In Development
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Project 'Rail Neer'</h3>
                  <p className="text-muted text-sm max-w-md">A Psychological horror game based on URBANEX</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-4">
                <div className="flex gap-4">
                  <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10">Psychological Horror</span>
                  <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10">Mystery</span>
                  <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10">Action</span>
                  <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10">Thriller</span>
                  <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10">Anomaly</span>
                </div>
                <button className="px-6 py-2 bg-white text-background font-bold text-sm rounded hover:bg-secondary hover:text-background transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  Wishlist
                </button>
              </div>
            </div>
          </motion.div>

          {/* Released Games - Empty State */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center p-12 rounded-2xl bg-surface/30 border border-white/5 border-dashed backdrop-blur-sm"
          >
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
              <MonitorPlay className="w-16 h-16 text-muted relative z-10" />
            </div>
            <h3 className="text-2xl font-bold text-muted mb-2">No Releases Yet</h3>
            <p className="text-center text-muted/60 max-w-sm">
              We're still cooking. Good things take time, great things take slightly more coffee.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto bg-surface/20 border-y border-white/5 backdrop-blur-md">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The <span className="text-primary">Architects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/40 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-b ${member.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface border border-white/10 mb-6 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-500">
                  <div className="w-full h-full bg-gradient-to-tr from-surface to-muted/20" />
                </div>
                
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-secondary text-sm font-medium mb-4">{member.role}</p>
                <p className="text-muted text-sm mb-6 h-16">{member.bio}</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted/60 uppercase tracking-wider mb-2">Fav Game</p>
                    <p className="text-sm text-text border-l-2 border-primary pl-2">{member.game}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted/60 uppercase tracking-wider mb-2">Tech</p>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map(skill => (
                        <span key={skill} className="text-xs px-2 py-1 bg-surface rounded border border-white/5 text-muted group-hover:border-white/20 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TIMELINE & TECH STACK (Split Grid) */}
      <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Timeline */}
        <div>
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <Globe className="text-primary" /> Roadmap
          </h2>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-transparent">
            {TIMELINE.map((item, i) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-background bg-secondary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-4 rounded-xl bg-surface/50 border border-white/5 group-hover:border-secondary/30 transition-colors">
                  <div className="text-secondary font-bold text-sm mb-1">{item.year}</div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <Layers className="text-secondary" /> Arsenal
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {TECH_STACK.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center justify-center p-6 rounded-xl bg-surface/30 border border-white/5 hover:bg-surface hover:border-white/20 transition-all gap-3 group"
              >
                <tech.icon className="w-8 h-8 text-muted group-hover:text-white transition-colors" />
                <span className="text-sm font-medium text-muted group-hover:text-white transition-colors">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 bg-background pt-20 pb-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          <h2 className="text-3xl font-black tracking-tighter mb-8">
            DEV<span className="text-primary">RIX</span>
          </h2>

          <div className="flex gap-6 mb-12">
            {[FaGithub, FaXTwitter, Disc, FaYoutube, Mail].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-muted hover:text-white hover:border-primary/50 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-muted/60 text-sm">
              &copy; {new Date().getFullYear()} Devrix Interactions. All rights reserved.
            </p>
            <p className="text-muted/40 text-xs italic">
              "We promise the next patch will fix the physics breaking. Probably."
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}