"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/lib/projects"

interface ProjectContentProps {
  project: Project
}

export function ProjectContent({ project }: ProjectContentProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-8 md:px-12 py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Link
              href="/#works"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <span>←</span> Back to Projects
            </Link>

            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-soehne text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-white">
              {project.title}
            </h1>

            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">{project.year}</p>
            <p className="font-inter text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto font-normal">
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-32 px-8 md:px-12">
        <div className="container mx-auto max-w-4xl">
          {/* Project Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-video w-full mb-24 overflow-hidden rounded-sm"
          >
            <Image
              src={project.projectImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
          </motion.div>

          {/* Long Description */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-24"
          >
            <h2 className="font-soehne text-3xl md:text-4xl font-bold mb-8 text-white">Overview</h2>
            <div className="space-y-6 font-inter text-lg text-white/70 leading-relaxed font-normal">
              {project.longDescription.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Technologies & Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="font-soehne text-2xl md:text-3xl font-bold mb-6 text-white">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm font-mono text-white/80 hover:border-accent hover:text-accent transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="font-soehne text-2xl md:text-3xl font-bold mb-6 text-white">Key Features</h3>
              <ul className="space-y-3 font-inter">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-white/70 font-normal">
                    <span className="text-accent mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Challenges & Solution */}
          {(project.challenges || project.solution) && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-24 space-y-8"
            >
              {project.challenges && (
                <div>
                  <h3 className="font-soehne text-2xl md:text-3xl font-bold mb-4 text-white">Challenges</h3>
                  <p className="font-inter text-lg text-white/70 leading-relaxed font-normal">{project.challenges}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h3 className="font-soehne text-2xl md:text-3xl font-bold mb-4 text-white">Solution</h3>
                  <p className="font-inter text-lg text-white/70 leading-relaxed font-normal">{project.solution}</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Links */}
          {(project.githubUrl || project.liveUrl) && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-8 border-t border-white/10"
            >
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 py-3 border border-white/20 rounded-full font-inter text-base tracking-wider text-white/80 hover:border-accent hover:text-accent transition-colors duration-300 font-medium"
                >
                  View on GitHub →
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 py-3 border border-white/20 rounded-full font-inter text-base tracking-wider text-white/80 hover:border-accent hover:text-accent transition-colors duration-300 font-medium"
                >
                  View Live Demo →
                </a>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
      />
    </>
  )
}
