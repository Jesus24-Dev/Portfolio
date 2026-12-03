import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Code2, FolderGit2, Clock, Building2 } from "lucide-react"
import { projects } from "../data/projects"

const allTech = new Set(projects.flatMap((p) => p.tech))

const stats = [
  { icon: FolderGit2, key: "projects", value: projects.length },
  { icon: Code2, key: "technologies", value: allTech.size },
  { icon: Clock, key: "time_reduction", value: "50%" },
  { icon: Building2, key: "departments", value: 3 },
]

export default function Stats() {
  const { t } = useTranslation()

  return (
    <section className="relative py-16">
      <div className="absolute inset-0 bg-denim-950/50" />
      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <stat.icon className="w-8 h-8 text-denim-400" />
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-denim-400 capitalize">
                {t(`stats.${stat.key}`)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
