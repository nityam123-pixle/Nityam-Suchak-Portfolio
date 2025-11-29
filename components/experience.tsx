"use client"

import { motion } from "framer-motion"

const experienceData = [
  {
    year: "Jan 2023 – Present",
    title: "Freelance & Personal Projects",
    location: "Remote",
    description:
      "As an independent full stack developer, I've designed and deployed 10+ web applications with Next.js, Node.js, Prisma, and MongoDB, ranging from a project management tool to a portfolio site and blog platform. I developed responsive UI/UX, authentication, role-based access, and API integration. With GitHub, Figma, and Vercel, I managed everything from design to deployment, gaining actual experience and delivering refined, user-friendly web applications.",
    highlight: true,
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-32 px-8 md:px-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">05 — EXPERIENCE</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Professional Journey</h2>
      </motion.div>

      {/* Experience Items */}
      <div className="space-y-16">
        {experienceData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative"
          >
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                  <p className="font-mono text-xs tracking-[0.3em] text-accent mb-2">{item.year}</p>
                  <h3 className="font-sans text-2xl md:text-3xl font-light mb-2">{item.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground">{item.location}</p>
                </div>
                {item.highlight && (
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                    </span>
                    <span className="font-mono text-xs tracking-wider text-muted-foreground">CURRENT</span>
                  </div>
                )}
              </div>
              <p className="text-white/70 leading-relaxed max-w-4xl">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mt-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
      />
    </section>
  )
}
