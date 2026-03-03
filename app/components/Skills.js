"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skills = [
  { name: "HTML", icon: "/images/html.svg", color: "#E34F26" },
  { name: "CSS", icon: "/images/css.svg", color: "#1572B6" },
  { name: "JavaScript", icon: "/images/javascript.svg", color: "#F7DF1E" },
  { name: "TypeScript", icon: "/images/typescript.svg", color: "#3178C6" },
  { name: "Python", icon: "/images/python.svg", color: "#3776AB" },
  { name: "React", icon: "/images/react.svg", color: "#61DAFB" },
  { name: "Bootstrap", icon: "/images/bootstrap.svg", color: "#7952B3" },
  { name: "Figma", icon: "/images/figma.svg", color: "#F24E1E" },
  { name: "Canva", icon: "/images/canva.svg", color: "#00C4CC" },
  { name: "Photoshop", icon: "/images/photoshop.svg", color: "#31A8FF" },
];

const categories = {
  "Linguagens": ["HTML", "CSS", "JavaScript", "TypeScript", "Python"],
  "Frameworks": ["React", "Bootstrap"],
  "Design": ["Figma", "Canva", "Photoshop"],
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-violet-400">
            Habilidades
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            Minhas <span className="gradient-text">tecnologias</span>
          </h2>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            Ferramentas e tecnologias que utilizo para criar experiencias digitais incriveis
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="space-y-12">
          {Object.entries(categories).map(([category, skillNames], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            >
              <h3 className="text-sm font-semibold tracking-wider uppercase text-muted mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-gradient-to-r from-violet-500 to-transparent" />
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {skillNames.map((name, i) => {
                  const skill = skills.find((s) => s.name === name);
                  if (!skill) return null;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="group relative flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 cursor-default"
                    >
                      <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: `radial-gradient(circle at center, ${skill.color}08, transparent 70%)`,
                        }}
                      />
                      <div className="relative w-10 h-10">
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <span className="relative text-sm font-medium text-muted group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
