import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  Workflow, BrainCircuit, Webhook, Server, Database, Code2,
} from "lucide-react"

const skillCategories = [
  {
    title: "Workflow Automation",
    icon: Workflow,
    skills: [
      "n8n",
      "Make",
      "Zapier",
      "Workflow Design",
      "Process Automation",
      "Error Handling",
      "Workflow Orchestration",
    ],
  },
  {
    title: "AI & LLM Integration",
    icon: BrainCircuit,
    skills: [
      "OpenAI API",
      "LLM Integration",
      "Prompt Engineering",
      "Context Engineering",
      "AI Workflows",
      "AI Agents",
    ],
  },
  {
    title: "API & Integrations",
    icon: Webhook,
    skills: [
      "REST APIs",
      "Webhooks",
      "HTTP Requests",
      "JSON",
      "API Authentication",
      "Third-Party Integrations",
      "HMAC Signatures",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Node.js",
      "Express",
      "NestJS",
      "SQL",
    ],
  },
  {
    title: "Databases & Infrastructure",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Prisma ORM",
      "Docker",
      "Docker Compose",
      "Linux (Ubuntu)",
    ],
  },
  {
    title: "Tools & Development",
    icon: Code2,
    skills: [
      "Git",
      "GitHub",
      "Google Sheets",
      "Google Forms",
      "React",
      "Tailwind CSS",
    ],
  },
]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="absolute inset-0 bg-white" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-denim-900 mb-4"
        >
          {t("skills.title")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-denim-600 max-w-2xl mx-auto mb-16"
        >
          {t("skills.subtitle")}
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-denim-50 border border-denim-200 rounded-2xl p-6 hover:border-denim-400 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-denim-200 group-hover:bg-denim-300 transition-colors">
                  <category.icon className="w-5 h-5 text-denim-700" />
                </div>
                <h3 className="text-lg font-semibold text-denim-900">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-denim-100 text-denim-700 border border-denim-200 hover:bg-denim-200 hover:text-denim-900 hover:border-denim-400 transition-all duration-200"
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
