import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Helmet } from "react-helmet-async"
import { ExternalLink, Code2, ArrowLeft } from "lucide-react"
import { projects } from "../data/projects"
import ImageWithLoader from "./ImageWithLoader"

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const lang = i18n.language.startsWith("es") ? "es" : "en"

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-denim-950">
        <Helmet>
          <title>{lang === "es" ? "Proyecto no encontrado" : "Project not found"} — Portfolio</title>
        </Helmet>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            {lang === "es" ? "Proyecto no encontrado" : "Project not found"}
          </h1>
          <button
            onClick={() => navigate("/")}
            className="text-denim-400 hover:text-denim-300 transition-colors"
          >
            {t("projects.detail.back")}
          </button>
        </div>
      </div>
    )
  }

  const content = project[lang]

  const sections = [
    { label: t("projects.detail.problem_context"), content: content.problemContext },
    { label: t("projects.detail.objective"), content: content.objective },
    { label: t("projects.detail.system_flow"), content: content.systemFlow },
    { label: t("projects.detail.result"), content: content.result },
  ]

  return (
    <div className="min-h-screen bg-denim-950">
      <Helmet>
        <title>{content.title} — Portfolio</title>
        <meta name="description" content={content.description} />
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-denim-400 hover:text-denim-200 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          {t("projects.detail.back")}
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white mb-8"
        >
          {content.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ImageWithLoader
            src={project.image}
            alt={content.title}
            className="w-full rounded-2xl mb-12 object-cover"
          />
        </motion.div>

        <div className="space-y-10">
          {sections.map((section, index) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <h2 className="text-xl font-semibold text-denim-400 mb-3">
                {section.label}
              </h2>
              <p className="text-denim-200 leading-relaxed">{section.content}</p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="text-xl font-semibold text-denim-400 mb-3">
              {t("projects.detail.technologies")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-lg bg-denim-800/60 text-denim-200 border border-denim-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-xl font-semibold text-denim-400 mb-3">
              {t("projects.detail.links")}
            </h2>
            <div className="flex gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-denim-600 hover:bg-denim-500 text-white transition-all duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                  {t("projects.view_project")}
                </a>
              )}
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-denim-600 text-denim-300 hover:bg-denim-800 hover:text-white transition-all duration-300"
              >
                <Code2 className="w-5 h-5" />
                {t("projects.view_code")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
