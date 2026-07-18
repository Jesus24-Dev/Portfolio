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

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-8"
        >
          {t("about.title")}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-denim-300 text-base md:text-lg leading-relaxed text-center space-y-4">
            {t("about.description").split("\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="flex justify-center items-center gap-8 mt-10">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 text-denim-400 hover:text-denim-200 transition-colors group"
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs">{t(`about.${label}`)}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
