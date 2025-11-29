"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"

export function AboutMe() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"])

  return (
    <section ref={containerRef} id="about" className="relative py-32 px-8 md:px-12 overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">02 — ABOUT ME</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">The Developer</h2>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-lg overflow-hidden rounded-sm w-full"
        >
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/nityam-suchak.jpg"
              alt="Nityam Suchak"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={90}
              style={{ objectFit: "cover" }}
            />
          </motion.div>

          {/* Decorative frame */}
          <div className="absolute inset-0 border border-white/10 pointer-events-none z-10" />
          <div className="absolute -bottom-2 -right-2 w-full h-full border border-white/5 -z-10" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-6">
            <p className="text-xl md:text-2xl font-light leading-relaxed text-white/90">
              Hey, I'm <span className="text-white font-medium">Nityam Suchak</span> — a fullstack developer with
              <span className="text-accent font-medium"> 2.5 years</span> of building solo projects from the ground up.
            </p>

            <p className="text-lg text-white/70 leading-relaxed">
              I experiment relentlessly with modern web technologies — from Next.js and React to Node.js, Python, and
              everything in between. I've built screen recorders, team management systems, automation workflows, and
              pixel-perfect landing pages.
            </p>

            <p className="text-lg text-white/70 leading-relaxed">
              I care deeply about UI/UX. Clean animations, smooth interactions, and that premium feel that makes
              products memorable. Every interface I build is a conversation with the user.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div>
              <p className="font-mono text-3xl md:text-4xl font-light text-white">2.5+</p>
              <p className="font-mono text-xs tracking-widest text-muted-foreground mt-2">YEARS EXP</p>
            </div>
            <div>
              <p className="font-mono text-3xl md:text-4xl font-light text-white">20+</p>
              <p className="font-mono text-xs tracking-widest text-muted-foreground mt-2">PROJECTS</p>
            </div>
            <div>
              <p className="font-mono text-3xl md:text-4xl font-light text-white">10+</p>
              <p className="font-mono text-xs tracking-widest text-muted-foreground mt-2">TECH STACK</p>
            </div>
          </div>
        </motion.div>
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
