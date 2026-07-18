import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  Database, Layout, Server, Cpu, Container,
  Terminal
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "TailwindCSS", "HTML/CSS"],
    icon: Layout,
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Python", "FastAPI"],
    icon: Server,
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB", "Redis"],
    icon: Database,
  },
  {
    title: "DevOps",
    skills: ["Docker", "CI/CD", "AWS", "Linux"],
    icon: Container,
  },
  {
    title: "Tools",
    skills: ["Git", "VS Code", "Figma", "Postman"],
    icon: Terminal,
  },
  {
    title: "AI & Automation",
    skills: ["LLM", "LangChain", "RAG", "Automation"],
    icon: Cpu,
  },
]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="absolute inset-0 bg-gradient-to-bl from-denim-950 via-denim-900 to-denim-950" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
        >
          {t("skills.title")}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-denim-900/30 border border-denim-800/50 rounded-2xl p-6 hover:border-denim-600/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-denim-800/50 group-hover:bg-denim-700/50 transition-colors">
                  <category.icon className="w-5 h-5 text-denim-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-denim-800/30 text-denim-300 border border-denim-700/30 hover:bg-denim-800/50 hover:text-denim-200 hover:border-denim-600/50 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
