import { Calendar, MapPin, Award, Heart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"

export default function About() {
  const experiences = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      period: "2022 - Present",
      description: "Leading frontend development for enterprise applications using React, TypeScript, and Next.js.",
    },
    {
      title: "Frontend Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description:
        "Developed responsive web applications and collaborated with design teams to implement pixel-perfect UIs.",
    },
    {
      title: "Junior Developer",
      company: "WebSolutions",
      period: "2019 - 2020",
      description: "Started my journey in web development, focusing on HTML, CSS, JavaScript, and React fundamentals.",
    },
  ]

  const achievements = [
    "Led development of 3 major product launches",
    "Improved application performance by 40%",
    "Mentored 5+ junior developers",
    "Contributed to 10+ open source projects",
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-red-500">Me</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate about creating exceptional digital experiences and solving complex problems through code.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Personal Info */}
            <div>
              <div className="mb-8">
                <img
                  src="/man.png?height=400&width=400"
                  alt="About me"
                  className="rounded-2xl w-full shadow-2xl"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="h-5 w-5 text-red-500" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Calendar className="h-5 w-5 text-red-500" />
                  <span>5+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span>Passionate about Clean Code</span>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-red-500 mb-6">My Story</h2>

              <p className="text-gray-300 leading-relaxed">
                My journey into web development began 5 years ago when I discovered the power of turning ideas into
                interactive digital experiences. What started as curiosity quickly became a passion for creating
                beautiful, functional, and user-centered applications.
              </p>

              <p className="text-gray-300 leading-relaxed">
                I specialize in modern frontend technologies, with expertise in React, TypeScript, and Next.js. My
                approach combines technical excellence with creative problem-solving, ensuring every project not only
                meets requirements but exceeds expectations.
              </p>

              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, or
                mentoring aspiring developers. I believe in continuous learning and sharing knowledge with the
                community.
              </p>

              <Button className="bg-red-500 hover:bg-red-600 text-white mt-6">Download Resume</Button>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">
              Work <span className="text-red-500">Experience</span>
            </h2>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <Card key={index} className="bg-gray-900 border-gray-800 hover:border-red-500 transition-colors">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-white text-xl">{exp.title}</CardTitle>
                        <p className="text-red-500 font-semibold">{exp.company}</p>
                      </div>
                      <div className="text-gray-400 mt-2 md:mt-0">{exp.period}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h2 className="text-4xl font-bold text-center mb-12">
              Key <span className="text-red-500">Achievements</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-6 bg-gray-900/50 rounded-lg border border-gray-800"
                >
                  <Award className="h-6 w-6 text-red-500 flex-shrink-0" />
                  <span className="text-gray-300">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
