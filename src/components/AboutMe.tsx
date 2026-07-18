import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Mail, Code2, Globe } from "lucide-react"

const socialLinks = [
  { icon: Mail, label: "contact_me", href: "mailto:email@example.com" },
  { icon: Code2, label: "github", href: "https://github.com" },
  { icon: Globe, label: "linkedin", href: "https://linkedin.com" },
]

export default function AboutMe() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="absolute inset-0 bg-gradient-to-tl from-denim-950 via-denim-900 to-denim-950" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12"
        >
          {t("about.title")}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-denim-800/40 border border-denim-700/50 rounded-2xl p-8 md:p-12 backdrop-blur-sm"
        >
          <div className="text-denim-200 text-lg md:text-xl leading-relaxed mb-8 text-center space-y-4">
            {t("about.description").split("\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-denim-800/70 border border-denim-600/50 text-denim-200 hover:bg-denim-700 hover:text-white hover:border-denim-400 transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
                <span>{t(`about.${label}`)}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
