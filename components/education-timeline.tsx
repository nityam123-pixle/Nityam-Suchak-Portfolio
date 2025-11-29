"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const educationData = [
  {
    year: "2023 - 2026",
    title: "Diploma in Computer Engineering",
    institution: "LJ University",
    description: "6th Semester, Ongoing",
    highlight: true,
  },
]

export function EducationTimeline() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Calculate line height to stop at each dot position
  // Since there's only 1 education item now, the line should fill completely
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section ref={containerRef} id="education" className="relative py-32 px-8 md:px-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — EDUCATION</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">The Learning Path</h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Animated Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10">
          <motion.div
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent via-accent to-transparent"
            style={{ height: lineHeight }}
          />
        </div>

        {/* Timeline Items */}
        <div className="space-y-24">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 ${index % 2 === 0 ? "" : "md:text-right"} pl-8 md:pl-0`}
            >
              {/* Content */}
              <div className={`${index % 2 === 0 ? "md:pr-16" : "md:order-2 md:pl-16"}`}>
                <div className="space-y-4">
                  <p className="font-mono text-xs tracking-[0.3em] text-accent">{item.year}</p>
                  <h3 className="font-sans text-2xl md:text-3xl font-light">{item.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground">{item.institution}</p>
                  <p className="text-white/70 leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Dot */}
              <div
                className={`absolute left-0 md:left-1/2 top-0 -translate-x-1/2 ${item.highlight ? "scale-150" : ""}`}
              >
                <div
                  className={`w-3 h-3 rounded-full border-2 ${
                    item.highlight ? "bg-accent border-accent" : "bg-background border-white/30"
                  }`}
                >
                  {item.highlight && (
                    <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-50" />
                  )}
                </div>
              </div>

              {/* Empty space for alternating layout */}
              <div className={index % 2 === 0 ? "hidden md:block" : "hidden md:block md:order-1"} />
            </motion.div>
          ))}
        </div>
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
