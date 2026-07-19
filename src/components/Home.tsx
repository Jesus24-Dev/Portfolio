import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Code2, Database, Layout, Server, Cpu, Container } from "lucide-react"

const techIcons = [
  { icon: Code2, label: "TypeScript" },
  { icon: Server, label: "Node.js" },
  { icon: Layout, label: "Express" },
  { icon: Cpu, label: "React" },
  { icon: Database, label: "PostgreSQL" },
  { icon: Container, label: "Docker" },
]

const fullProfession = "Full Stack Developer | AI Automation | LLM Engineering"

export default function Home() {
  const { t } = useTranslation()
  const [displayed, setDisplayed] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let i = 0
    setDisplayed("")
    const interval = setInterval(() => {
      if (i <= fullProfession.length) {
        setDisplayed(fullProfession.slice(0, i))
        i++
      } else {
        clearInterval(interval)
        setShowCursor(false)
      }
    }, 35)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden grain"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-denim-950 via-denim-900 to-denim-950" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-denim-500 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-denim-400 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-denim-400 text-lg md:text-xl mb-4"
        >
          {t("home.greeting")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-gradient"
        >
          {t("home.name")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-denim-300 mb-4 font-medium min-h-[2rem]"
        >
          {displayed}
          {showCursor && <span className="cursor-blink" />}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-denim-200 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {t("home.description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <p className="text-denim-400 text-sm uppercase tracking-widest mb-6">
            {t("home.tech_stack")}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {techIcons.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="p-3 rounded-xl bg-denim-800/60 border border-denim-700/50 group-hover:border-denim-400/50 group-hover:bg-denim-700/60 transition-all duration-300">
                  <Icon className="w-6 h-6 text-denim-400 group-hover:text-denim-300" />
                </div>
                <span className="text-xs text-denim-400 group-hover:text-denim-300 transition-colors">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
