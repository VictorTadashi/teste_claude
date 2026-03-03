"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const stats = [
    { label: "Projetos", value: "3+" },
    { label: "Tecnologias", value: "10+" },
    { label: "Formacao", value: "FIAP" },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[128px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-violet-400">
            Sobre mim
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            Conheca minha <span className="gradient-text">trajetoria</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto lg:mx-0"
          >
            <div className="relative w-72 h-80 sm:w-80 sm:h-96">
              <div className="absolute -inset-1 bg-gradient-to-br from-violet-600 to-cyan-500 rounded-2xl blur opacity-30" />
              <div className="relative h-full rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/images/profile.jpg"
                  alt="Victor Tadashi"
                  fill
                  className="object-cover object-top"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3"
              >
                <p className="text-xs text-muted">Estudante</p>
                <p className="text-sm font-bold text-violet-400">Engenharia de Software</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted leading-relaxed text-lg">
              Sou estudante de <span className="text-white font-medium">Engenharia de Software na FIAP</span> e apaixonado por tecnologia desde sempre. Ao longo da minha trajetoria, tive a oportunidade de desenvolver projetos que unem criatividade e inovacao.
            </p>
            <p className="mt-4 text-muted leading-relaxed text-lg">
              Durante o ensino medio, criei um projeto de conclusao inovador — uma startup de tecnologia avaliada por especialistas e investidores do setor — o que reforcou minha vontade de empreender e criar solucoes com impacto real.
            </p>
            <p className="mt-4 text-muted leading-relaxed text-lg">
              Estou sempre em busca de novos desafios e acredito que a tecnologia tem o poder de transformar o mundo.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/5"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* CV Download */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <a
                href="/arquivos/CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full border border-violet-500/30 text-violet-400 hover:bg-violet-500/10 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
