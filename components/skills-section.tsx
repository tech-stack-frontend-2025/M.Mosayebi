"use client"

import { Card } from "@/components/ui/card"

const skills = [
  { name: "JavaScript", level: 95, icon: "⚡" },
  { name: "React", level: 90, icon: "⚛️" },
  { name: "TypeScript", level: 88, icon: "🔷" },
  { name: "Next.js", level: 85, icon: "▲" },
  { name: "Python", level: 90, icon: "🐍" },
  { name: "C++", level: 85, icon: "⚙️" },
  { name: "Qt Framework", level: 80, icon: "🖥️" },
  { name: "AI Integration", level: 85, icon: "🤖" },
  { name: "Node.js", level: 82, icon: "🟢" },
  { name: "Tailwind CSS", level: 92, icon: "🎨" },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to create exceptional digital
            experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{skill.icon}</span>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Proficiency</span>
                    <span className="font-medium">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        animationDelay: `${index * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
