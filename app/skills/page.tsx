import { Code, Palette, Database, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navigation from "@/components/navigation"

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js", level: 88 },
        { name: "JavaScript", level: 95 },
        { name: "HTML5", level: 98 },
        { name: "CSS3", level: 92 },
      ],
    },
    {
      title: "Styling & Design",
      icon: Palette,
      skills: [
        { name: "Tailwind CSS", level: 92 },
        { name: "Styled Components", level: 85 },
        { name: "SASS/SCSS", level: 88 },
        { name: "CSS Modules", level: 80 },
        { name: "Figma", level: 75 },
        { name: "Adobe XD", level: 70 },
      ],
    },
    {
      title: "Tools & Technologies",
      icon: Zap,
      skills: [
        { name: "Git", level: 90 },
        { name: "Webpack", level: 82 },
        { name: "Vite", level: 85 },
        { name: "ESLint", level: 88 },
        { name: "Prettier", level: 90 },
        { name: "Jest", level: 80 },
      ],
    },
    {
      title: "Backend & Database",
      icon: Database,
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 70 },
        { name: "MongoDB", level: 72 },
        { name: "PostgreSQL", level: 68 },
        { name: "REST APIs", level: 85 },
        { name: "GraphQL", level: 65 },
      ],
    },
  ]

  const certifications = [
    "React Developer Certification - Meta",
    "Advanced JavaScript - FreeCodeCamp",
    "TypeScript Fundamentals - Microsoft",
    "AWS Cloud Practitioner",
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="text-red-500">Skills</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and the tools I use to bring ideas to life.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-20">
            {skillCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="bg-gray-900 border-gray-800 hover:border-red-500 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <category.icon className="h-6 w-6 text-red-500" />
                    <span>{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-red-500 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-red-500 to-red-400 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Soft Skills */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-red-500">Soft Skills</h2>
              <div className="space-y-4">
                {[
                  "Problem Solving",
                  "Team Collaboration",
                  "Project Management",
                  "Communication",
                  "Mentoring",
                  "Continuous Learning",
                ].map((skill, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-gray-900/50 rounded-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-red-500">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-gray-900/50 rounded-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Goals */}
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-8">
              Currently <span className="text-red-500">Learning</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {["Three.js", "React Native", "Docker", "Kubernetes", "Python", "Machine Learning"].map((tech, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-red-500/20 text-red-400 rounded-full border border-red-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
