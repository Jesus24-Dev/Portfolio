import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Mail, Code2, Globe } from "lucide-react"

const socialLinks = [
  { icon: Mail, label: "contact_me", href: "mailto:siritjesus24@gmail.com" },
  { icon: Code2, label: "github", href: "https://github.com/Jesus24-Dev" },
  { icon: Globe, label: "linkedin", href: "https://www.linkedin.com/in/jes%C3%BAs-sirit-b94037266/" },
]

export default function AboutMe() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="absolute inset-0 bg-white" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-denim-900 mb-8"
        >
          {t("about.title")}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-denim-700 text-base md:text-lg leading-relaxed text-center space-y-4">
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
                className="flex flex-col items-center gap-1 text-denim-500 hover:text-denim-700 transition-colors group"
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
