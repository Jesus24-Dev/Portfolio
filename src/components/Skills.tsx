import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  Code2, Layout, Server, Database, Container,
  ShieldCheck, Cpu, GitBranch, Shield
} from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["TypeScript", "JavaScript (ES6+)", "Java", "SQL", "HTML5", "CSS3"],
    icon: Code2,
  },
  {
    title: "Frontend",
    skills: ["React", "React Router", "Context API", "Redux", "Tailwind CSS", "Bootstrap"],
    icon: Layout,
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "NestJS", "Spring Boot", "REST APIs", "Webhooks"],
    icon: Server,
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQLite", "Prisma ORM", "Sequelize"],
    icon: Database,
  },
  {
    title: "DevOps",
    skills: ["Docker", "Docker Compose", "Linux (Ubuntu)", "Git", "GitHub"],
    icon: Container,
  },
  {
    title: "Testing",
    skills: ["Jest", "JUnit", "Mockito"],
    icon: ShieldCheck,
  },
  {
    title: "AI & Automation",
    skills: ["OpenAI API / LLM Integration", "Prompt Engineering", "Context Engineering", "AI Agents", "n8n", "Make", "Zapier"],
    icon: Cpu,
  },
  {
    title: "Architecture",
    skills: ["Clean Architecture", "Layered Architecture", "SOLID", "Clean Code", "Design Patterns", "REST API Design"],
    icon: GitBranch,
  },
  {
    title: "Security",
    skills: ["OWASP Top 10", "API Security", "Input Validation", "Authentication & Authorization"],
    icon: Shield,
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
