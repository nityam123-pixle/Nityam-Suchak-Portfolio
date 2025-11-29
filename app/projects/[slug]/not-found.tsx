import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"

export default function NotFound() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-8 md:px-12">
        <div className="text-center max-w-2xl">
          <h1 className="font-sans text-6xl md:text-8xl font-light mb-6">404</h1>
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">PROJECT NOT FOUND</p>
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            The project you're looking for doesn't exist or has been moved.
          </p>
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full font-mono text-sm tracking-wider text-white/80 hover:border-accent hover:text-accent transition-colors duration-300"
          >
            ← Back to Projects
          </Link>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  )
}
