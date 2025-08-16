import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "MusicRoom App",
      description:
        "A sophisticated Qt-based music player featuring real-time audio visualization, advanced playlist management, and custom audio effects. Built with modern C++ and OpenGL for smooth performance.",
      image: "/modern-music-player.png",
      technologies: ["Qt", "C++", "OpenGL", "Audio Processing", "SQLite"],
      liveUrl: "#",
      githubUrl: "https://github.com/MrRobert",
    },
    {
      title: "AI-Powered Task Dashboard",
      description:
        "An intelligent task management system that uses machine learning to predict task completion times and optimize workflow. Features smart categorization and productivity insights.",
      image: "/modern-task-dashboard.png",
      technologies: ["React", "TypeScript", "Python", "TensorFlow", "FastAPI"],
      liveUrl: "#",
      githubUrl: "https://github.com/MrRobert",
    },
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with real-time inventory management, payment processing, and AI-driven product recommendations. Built for scalability and performance.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Redis"],
      liveUrl: "#",
      githubUrl: "https://github.com/MrRobert",
    },
    {
      title: "Real-Time Chat Application",
      description:
        "A modern chat application with end-to-end encryption, file sharing, and AI-powered message translation. Supports group chats and video calls.",
      image: "/modern-chat-app.png",
      technologies: ["React", "Socket.io", "Node.js", "WebRTC", "MongoDB"],
      liveUrl: "#",
      githubUrl: "https://github.com/MrRobert",
    },
    {
      title: "Portfolio Website",
      description:
        "This very website! A responsive portfolio showcasing modern web development practices with smooth animations, dark mode support, and optimized performance.",
      image: "/modern-portfolio-website.png",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      liveUrl: "#",
      githubUrl: "https://github.com/MrRobert",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-foreground">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my recent work spanning frontend development, system programming, and AI integration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-semibold font-serif group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-sm">{project.description}</p>

                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs px-2 py-1">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1 text-xs" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
