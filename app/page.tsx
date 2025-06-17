"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, ArrowDown, Code2, Zap, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
          {/* Left Side - Content */}
          <div className="space-y-6 md:space-y-8 order-2 md:order-1">
            {/* Main Heading */}
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
                <span className="block text-white mb-2">Alex Johnson</span>
                <span className="block bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
                  Frontend Developer
                </span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed max-w-lg">
                I create beautiful, responsive web applications with modern technologies and clean code.
              </p>
            </div>

            {/* Simple Terminal Display */}
            <div className="w-full max-w-md bg-gray-900 rounded-lg border border-gray-700 shadow-xl">
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-800 rounded-t-lg">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="p-4 font-mono text-sm">
                <div className="text-green-400">$ npm run dev</div>
                <div className="text-gray-300 mt-1">Ready to build amazing things!</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <Link href="/projects">
                <Button className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg shadow-lg hover:shadow-red-500/25 transition-all duration-300">
                  View My Work
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg transition-all duration-300"
                >
                  Get In Touch
                </Button>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400">Follow me:</span>
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all duration-300"
                >
                  <Github className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all duration-300"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all duration-300"
                >
                  <Mail className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side - Image with Floating Elements */}
          <div className="relative flex items-center justify-center h-[400px] sm:h-[500px] order-1 md:order-2">
            {/* Main Profile Image */}
            <div className="relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-spin-slow"></div>
                <img
                  src="/man.png?height=400&width=400"
                  alt="Alex Johnson"
                  className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-8 border-black shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-green-500 w-8 h-8 rounded-full border-4 border-black animate-pulse"></div>
              </div>
            </div>

            {/* Floating Code Snippets - Responsive positioning */}
            <div className="absolute top-0 -left-4 sm:-left-16 bg-gray-900/90 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-green-400 animate-float shadow-xl hidden sm:block">
              <div>{"const dev = {"}</div>
              <div className="ml-2 text-red-400">{"name: 'Alex',"}</div>
              <div className="ml-2 text-blue-400">{"skills: ['React']"}</div>
              <div>{"}"}</div>
            </div>

            <div className="absolute top-16 -right-4 sm:-right-20 bg-gray-900/90 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-yellow-400 animate-float delay-1000 shadow-xl hidden sm:block">
              <div>{"function build() {"}</div>
              <div className="ml-2 text-purple-400">{"return magic;"}</div>
              <div>{"}"}</div>
            </div>

            <div className="absolute -bottom-8 -left-4 sm:-left-20 bg-gray-900/90 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-cyan-400 animate-float delay-2000 shadow-xl hidden sm:block">
              <div>{"<Component"}</div>
              <div className="ml-2 text-red-400">{"awesome={true}"}</div>
              <div>{"/>"}</div>
            </div>

            <div className="absolute bottom-20 -right-4 sm:-right-16 bg-gray-900/90 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-pink-400 animate-float delay-3000 shadow-xl hidden sm:block">
              <div>{"npm install"}</div>
              <div className="text-green-400">{"success ✓"}</div>
            </div>

            {/* Floating Icons - Visible on all screens */}
            <div className="absolute top-4 left-8 p-2 sm:p-3 bg-red-500/20 rounded-full animate-float delay-500">
              <Code2 className="h-4 w-4 sm:h-6 sm:w-6 text-red-400" />
            </div>

            <div className="absolute top-32 right-4 p-2 sm:p-3 bg-red-500/20 rounded-full animate-float delay-1500">
              <Zap className="h-4 w-4 sm:h-6 sm:w-6 text-yellow-400" />
            </div>

            <div className="absolute bottom-4 left-4 p-2 sm:p-3 bg-red-500/20 rounded-full animate-float delay-2500">
              <Star className="h-4 w-4 sm:h-6 sm:w-6 text-blue-400" />
            </div>

            <div className="absolute bottom-32 right-8 p-2 sm:p-3 bg-red-500/20 rounded-full animate-float delay-3500">
              <Heart className="h-4 w-4 sm:h-6 sm:w-6 text-pink-400" />
            </div>

            {/* Floating Geometric Shapes - Reduced on mobile */}
            <div className="absolute -top-8 left-16 w-8 h-8 sm:w-12 sm:h-12 bg-red-500/30 rounded-lg rotate-12 animate-float delay-1000 hidden sm:block"></div>
            <div className="absolute top-24 -right-8 w-6 h-6 sm:w-8 sm:h-8 bg-red-500/40 rounded-full animate-float delay-2000 hidden sm:block"></div>
            <div className="absolute -bottom-4 right-16 w-8 h-8 sm:w-10 sm:h-10 bg-red-500/25 rounded-lg rotate-45 animate-float delay-3000 hidden sm:block"></div>

            {/* Pulsing Dots - Visible on all screens */}
            <div className="absolute top-12 right-12 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
            <div className="absolute bottom-12 right-20 w-1 h-1 bg-red-500 rounded-full animate-ping delay-2000"></div>

            {/* Tech Stack Floating Labels - Responsive */}
            <div className="absolute -top-4 right-24 px-2 py-1 sm:px-3 sm:py-1 bg-red-500/20 text-red-400 rounded-full text-[10px] sm:text-xs border border-red-500/30 animate-float delay-2500">
              React
            </div>
            <div className="absolute -bottom-2 left-24 px-2 py-1 sm:px-3 sm:py-1 bg-red-500/20 text-red-400 rounded-full text-[10px] sm:text-xs border border-red-500/30 animate-float delay-4500">
              Next.js
            </div>

            {/* Background Glow Effects */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-20 -right-20 w-32 h-32 bg-red-500/15 rounded-full blur-3xl animate-pulse delay-2000"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 text-red-500" />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
            <div className="p-4 sm:p-6">
              <div className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">50+</div>
              <div className="text-sm sm:text-base text-gray-300">Projects Completed</div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">5+</div>
              <div className="text-sm sm:text-base text-gray-300">Years Experience</div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">30+</div>
              <div className="text-sm sm:text-base text-gray-300">Happy Clients</div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm sm:text-base text-gray-400">© 2024 Alex Johnson. Built with React & Next.js</p>
        </div>
      </footer>
    </div>
  )
}
