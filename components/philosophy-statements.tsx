"use client"

import { motion } from "framer-motion"

const statements = [
  {
    number: "I",
    title: "SIMPLICITY",
    description: "Complexity is the enemy of execution. The most elegant solutions feel inevitable.",
  },
  {
    number: "II",
    title: "ITERATION",
    description: "Ship fast, learn faster. Every release is a hypothesis waiting to be tested.",
  },
  {
    number: "III",
    title: "CRAFT",
    description: "Details matter. The difference between good and great lives in the margins.",
  },
  {
    number: "IV",
    title: "IMPACT",
    description: "Code is a means, not an end. The goal is always to solve real problems for real people.",
  },
]

export function PhilosophyStatements() {
  return (
    <section className="py-32 px-8 md:px-12 lg:px-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground">CORE BELIEFS</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {statements.map((statement, index) => (
          <motion.div
            key={statement.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group"
          >
            <div className="flex gap-6">
              <span className="font-mono text-xs text-muted-foreground">{statement.number}</span>
              <div>
                <h3 className="font-sans text-xl md:text-2xl font-medium tracking-tight mb-3 group-hover:text-foreground/80 transition-colors">
                  {statement.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{statement.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
