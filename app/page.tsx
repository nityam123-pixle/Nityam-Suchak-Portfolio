import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { AboutMe } from "@/components/about-me"
import { About } from "@/components/about"
import { Works } from "@/components/works"
import { EducationTimeline } from "@/components/education-timeline"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { TechMarquee } from "@/components/tech-marquee"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SectionBlend } from "@/components/section-blend"

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <SectionBlend />
        <AboutMe />
        <About />
        <Works />
        <EducationTimeline />
        <Experience />
        <Skills />
        <TechMarquee />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
