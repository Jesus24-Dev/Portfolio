import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { ExternalLink, Code2 } from "lucide-react"

const projects = [
  {
    title: "Project One",
    description: "A full-stack web application built with React and Node.js",
    tech: ["React", "Node.js", "PostgreSQL", "Docker"],
    image: "https://placehold.co/600x400/1a5fb4/ffffff?text=Project+1",
    live: "https://example.com",
    code: "https://github.com",
  },
  {
    title: "Project Two",
    description: "AI-powered automation tool for data processing",
    tech: ["Python", "FastAPI", "React", "AI"],
    image: "https://placehold.co/600x400/2878cf/ffffff?text=Project+2",
    live: "https://example.com",
    code: "https://github.com",
  },
  {
    title: "Project Three",
    description: "Scalable microservices architecture with Docker",
    tech: ["Node.js", "Express", "Docker", "MongoDB"],
    image: "https://placehold.co/600x400/4f95e1/ffffff?text=Project+3",
    live: "https://example.com",
    code: "https://github.com",
  },
]

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-denim-950 via-denim-900 to-denim-950" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
        >
          {t("projects.title")}
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-denim-900/30 border border-denim-800/50 rounded-2xl overflow-hidden hover:border-denim-600/50 transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-denim-300 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-denim-800/50 text-denim-300 border border-denim-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-denim-400 hover:text-denim-300 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t("projects.view_project")}
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-denim-400 hover:text-denim-300 transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    {t("projects.view_code")}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
