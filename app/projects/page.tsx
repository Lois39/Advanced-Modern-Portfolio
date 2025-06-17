import { ExternalLink, Github, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with user authentication, payment processing, inventory management, and admin dashboard. Built with modern technologies for optimal performance.",
      longDescription:
        "This comprehensive e-commerce platform features a responsive design, secure payment integration with Stripe, real-time inventory tracking, and a powerful admin panel for managing products and orders.",
      tech: ["Next.js", "TypeScript", "Stripe", "Prisma", "PostgreSQL", "Tailwind CSS"],
      image: "/ecommerce.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: true,
      date: "2024",
    },
    {
      title: "Task Management Dashboard",
      description:
        "A collaborative project management tool with real-time updates, drag-and-drop functionality, team collaboration features, and advanced analytics.",
      longDescription:
        "Built for teams to manage projects efficiently with features like real-time collaboration, task assignments, progress tracking, and detailed analytics dashboard.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Chart.js"],
      image: "/task.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: true,
      date: "2023",
    },
    {
      title: "Weather Analytics App",
      description:
        "A comprehensive weather application with location-based forecasts, interactive maps, historical data analysis, and detailed weather analytics.",
      longDescription:
        "Features include 7-day forecasts, weather maps, historical data comparison, and detailed analytics with beautiful data visualizations.",
      tech: ["React", "TypeScript", "Weather API", "Chart.js", "Mapbox", "CSS3"],
      image: "/weather.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: false,
      date: "2023",
    },
    {
      title: "Social Media Dashboard",
      description:
        "A unified dashboard for managing multiple social media accounts with analytics, scheduling, and engagement tracking features.",
      longDescription:
        "Streamlines social media management with post scheduling, analytics tracking, engagement monitoring, and multi-platform integration.",
      tech: ["Next.js", "React", "API Integration", "Chart.js", "Tailwind CSS"],
      image: "/social.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: false,
      date: "2023",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website showcasing projects and skills with smooth animations and interactive elements.",
      longDescription:
        "Built with performance and accessibility in mind, featuring smooth animations, responsive design, and optimized loading times.",
      tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
      image: "/portfolio.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: false,
      date: "2024",
    },
    {
      title: "Fitness Tracking App",
      description:
        "A comprehensive fitness application with workout tracking, progress monitoring, and personalized fitness plans.",
      longDescription:
        "Helps users track workouts, monitor progress, set goals, and follow personalized fitness plans with detailed analytics.",
      tech: ["React Native", "Firebase", "Chart.js", "AsyncStorage"],
      image: "/fitness.png?height=300&width=500",
      github: "#",
      live: "#",
      featured: false,
      date: "2022",
    },
  ]

  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="text-red-500">Projects</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A showcase of my recent work, featuring web applications built with modern technologies and best
              practices.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12 text-red-500">Featured Projects</h2>
            <div className="space-y-12">
              {featuredProjects.map((project, index) => (
                <Card
                  key={index}
                  className="bg-gray-900 border-gray-800 hover:border-red-500 transition-all duration-300 overflow-hidden"
                >
                  <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    <div className={`relative group ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                      <img
                        src={project.image || "/man.png"}
                        alt={project.title}
                        className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                        >
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Button>
                        <Button size="sm" className="bg-red-500 hover:bg-red-600">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </Button>
                      </div>
                    </div>

                    <div className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                      <div className="flex items-center space-x-2 mb-4">
                        <Calendar className="h-4 w-4 text-red-500" />
                        <span className="text-gray-400">{project.date}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">{project.longDescription}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm border border-red-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex space-x-4">
                        <Button
                          variant="outline"
                          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                        >
                          <Github className="h-4 w-4 mr-2" />
                          View Code
                        </Button>
                        <Button className="bg-red-500 hover:bg-red-600">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h2 className="text-3xl font-bold mb-12 text-red-500">Other Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherProjects.map((project, index) => (
                <Card
                  key={index}
                  className="bg-gray-900 border-gray-800 hover:border-red-500 transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/man.png"}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black/70 px-2 py-1 rounded">
                      <Calendar className="h-3 w-3 text-red-500" />
                      <span className="text-xs text-gray-300">{project.date}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-red-500 hover:bg-red-600">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-white">{project.title}</CardTitle>
                    <CardDescription className="text-gray-400">{project.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded text-xs">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
