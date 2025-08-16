"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Linkedin, Github } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-foreground">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to bring your ideas to life? I'm always excited to discuss new projects and opportunities. Let's
              create something amazing together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-primary text-2xl font-serif">Let's Connect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="flex items-center gap-4 group">
                  <Mail className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-lg">robert@example.com</span>
                </div>

                <div className="pt-6">
                  <h3 className="font-semibold text-xl mb-6">Find Me Online</h3>
                  <div className="flex gap-4">
                    <Button
                      size="lg"
                      variant="outline"
                      className="hover:scale-105 transition-transform bg-transparent"
                      asChild
                    >
                      <a href="https://linkedin.com/in/robert" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="h-5 w-5 mr-2" />
                        LinkedIn
                      </a>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="hover:scale-105 transition-transform bg-transparent"
                      asChild
                    >
                      <a href="https://github.com/MrRobert" target="_blank" rel="noopener noreferrer">
                        <Github className="h-5 w-5 mr-2" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="pt-6 p-4 bg-primary/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-semibold text-green-700">Available for Projects</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Currently accepting new freelance projects and full-time opportunities.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-primary text-2xl font-serif">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12 text-lg focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="h-12 text-lg focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell me about your project..."
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="text-lg focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg hover:scale-105 transition-transform">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
