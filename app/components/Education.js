"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    period: "2025 - Presente",
    title: "Engenharia de Software",
    institution: "FIAP",
    description:
      "Cursando Engenharia de Software com foco em desenvolvimento web, arquitetura de sistemas e metodologias ageis.",
    type: "university",
  },
  {
    period: "2022 - 2024",
    title: "Ensino Medio Completo",
    institution: "FIAP School",
    description:
      "Conclusao do ensino medio com projeto de destaque — uma startup de tecnologia avaliada por especialistas e investidores do setor.",
    type: "school",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[128px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-violet-400">
            Educacao
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            Minha <span className="gradient-text">formacao</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-2 w-5 h-5 rounded-full border-2 border-violet-500 bg-background flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-violet-500" />
                </div>

                <div className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300">
                  <span className="text-xs font-semibold tracking-wider uppercase text-violet-400">
                    {item.period}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-400">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
