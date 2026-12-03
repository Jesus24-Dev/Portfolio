import { useState, type FormEvent } from "react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import emailjs from "@emailjs/browser"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

export default function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus("idle")

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          email: formData.email,
          from_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setStatus("success")
      setFormData({ name: "", email: "", message: "" })
    } catch {
      setStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center relative grain"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-denim-950 via-denim-900 to-denim-950" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-20 w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-4"
        >
          {t("contact.title")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-denim-300 max-w-xl mx-auto mb-12"
        >
          {t("contact.subtitle")}
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-denim-300 mb-2 text-sm">
              {t("contact.name")}
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder={t("contact.placeholder_name")}
              className="w-full px-4 py-3 rounded-xl bg-denim-800/40 border border-denim-700/50 text-white placeholder-denim-400 focus:outline-none focus:border-denim-400 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-denim-300 mb-2 text-sm">
              {t("contact.email")}
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder={t("contact.placeholder_email")}
              className="w-full px-4 py-3 rounded-xl bg-denim-800/40 border border-denim-700/50 text-white placeholder-denim-400 focus:outline-none focus:border-denim-400 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-denim-300 mb-2 text-sm"
            >
              {t("contact.message")}
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder={t("contact.placeholder_message")}
              className="w-full px-4 py-3 rounded-xl bg-denim-800/40 border border-denim-700/50 text-white placeholder-denim-400 focus:outline-none focus:border-denim-400 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-denim-600 hover:bg-denim-500 text-white font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {t("contact.sending")}
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                {t("contact.send")}
              </>
            )}
          </button>

          {status === "success" && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-green-900/30 border border-green-700/50 text-green-400">
              <CheckCircle className="w-5 h-5" />
              {t("contact.success")}
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-red-900/30 border border-red-700/50 text-red-400">
              <AlertCircle className="w-5 h-5" />
              {t("contact.error")}
            </div>
          )}
        </motion.form>
      </div>
    </section>
  )
}
