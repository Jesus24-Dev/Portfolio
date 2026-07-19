import { useRef, useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { projects } from "../data/projects"

export default function Projects() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const scrollRef = useRef<HTMLDivElement>(null)
  const lang = i18n.language.startsWith("es") ? "es" : "en"
  const [selectedTech, setSelectedTech] = useState("")

  const allTech = useMemo(() => {
    const set = new Set<string>()
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [])

  const filtered = useMemo(
    () =>
      selectedTech
        ? projects.filter((p) => p.tech.includes(selectedTech))
        : projects,
    [selectedTech]
  )

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    })
  }

  return (
    <section id="projects" className="min-h-screen flex items-center relative grain">
      <div className="absolute inset-0 bg-gradient-to-tr from-denim-950 via-denim-900 to-denim-950" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-8"
        >
          {t("projects.title")}
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedTech("")}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-all duration-200 ${
              !selectedTech
                ? "bg-denim-600 border-denim-500 text-white"
                : "bg-denim-800/50 border-denim-700/50 text-denim-300 hover:bg-denim-700/50"
            }`}
          >
            {t("projects.filter_all")}
          </button>
          {allTech.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech === selectedTech ? "" : tech)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all duration-200 ${
                tech === selectedTech
                  ? "bg-denim-600 border-denim-500 text-white"
                  : "bg-denim-800/50 border-denim-700/50 text-denim-300 hover:bg-denim-700/50"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-denim-800/80 text-denim-300 hover:bg-denim-700 hover:text-white transition-all hidden md:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-denim-800/80 text-denim-300 hover:bg-denim-700 hover:text-white transition-all hidden md:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {filtered.map((project, index) => {
              const content = project[lang]
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => navigate(`/project/${project.id}`)}
                  className="snap-start shrink-0 w-80 bg-denim-800/40 border border-denim-700/50 rounded-2xl overflow-hidden hover:border-denim-500/50 transition-all duration-300 cursor-pointer group"
                >
                  <div className="overflow-hidden">
                    <img
                      src={project.image}
                      alt={content.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-white mb-1 line-clamp-1">
                      {content.title}
                    </h3>
                    <p className="text-denim-300 text-xs mb-3 line-clamp-2">
                      {content.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] rounded-md bg-denim-800/70 text-denim-200 border border-denim-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 text-[10px] rounded-md bg-denim-800/70 text-denim-400 border border-denim-600/50">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
