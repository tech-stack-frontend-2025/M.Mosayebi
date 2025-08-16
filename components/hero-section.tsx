"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left side - About Me */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-6xl md:text-8xl font-bold font-serif mb-4">about</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Frontend developer specializing in web development and AI integration. I create clean, elegant and
                efficient interactive experiences that push the boundaries of what's possible on the web.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Mohammad "Robert"</h3>
              <p className="text-muted-foreground">
                Passionate about crafting exceptional user experiences through modern web technologies, system
                programming, and artificial intelligence. I bridge the gap between beautiful design and powerful
                functionality.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Web Development
                </span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  AI Integration
                </span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  System Programming
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Developer */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <h2 className="text-6xl md:text-8xl font-bold font-serif mb-4">{"<developer>"}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Frontend developer who writes clean, scalable, and maintainable code using cutting-edge technologies.
                From React applications to Qt desktop software, I deliver solutions that perform beautifully across all
                platforms.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="text-lg px-8 py-3 hover:scale-105 transition-transform"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="text-lg px-8 py-3 hover:scale-105 transition-transform"
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
