"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Fernando Barra",
    description:
      "Portfolio profissional e pagina de vendas com design responsivo e otimizacao de performance. Desenvolvido com foco em conversao e experiencia do usuario.",
    link: "https://www.fernandobarra.com.br",
    tags: ["Web Design", "Performance", "Responsivo"],
    color: "from-violet-600 to-purple-600",
  },
  {
    title: "Fixy",
    description:
      "Projeto de conclusao do ensino medio. Site institucional para uma startup ficticia de reparos, aplicando conceitos de empreendedorismo e desenvolvimento web.",
    link: "https://www.fixy-repair.com.br/",
    tags: ["Startup", "Institucional", "Empreendedorismo"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Skillplace",
    description:
      "Site institucional para uma escola educacional focada em IA, com enfase em responsividade e experiencia do usuario moderna.",
    link: "https://www.skillplace.com.br/",
    tags: ["Educacao", "IA", "UX Design"],
    color: "from-emerald-500 to-teal-600",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[128px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-violet-400">
            Portfolio
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            Meus <span className="gradient-text">projetos</span>
          </h2>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            Alguns dos projetos que desenvolvi, combinando design e tecnologia
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 overflow-hidden transition-all duration-500"
            >
              {/* Gradient Header */}
              <div className={`h-48 bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center`}>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <span className="text-white/80 text-sm font-medium">{project.link.replace("https://www.", "").replace("/", "")}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 pb-6">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 group-hover:text-violet-300 transition-colors">
                  Visitar site
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
