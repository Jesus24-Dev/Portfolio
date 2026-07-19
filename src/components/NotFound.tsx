import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { Home } from "lucide-react"

export default function NotFound() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-denim-950">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-8xl font-bold text-denim-500 mb-4">404</h1>
        <p className="text-xl text-denim-300 mb-8">
          {t("not_found")}
        </p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-denim-600 hover:bg-denim-500 text-white transition-all duration-300"
        >
          <Home className="w-5 h-5" />
          {t("go_home")}
        </button>
      </motion.div>
    </div>
  )
}
