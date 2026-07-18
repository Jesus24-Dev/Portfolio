import { useTranslation } from "react-i18next"

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "es" : "en")
  }

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 rounded-md border border-denim-600 text-denim-300 hover:bg-denim-800 hover:text-white transition-all text-sm font-medium"
    >
      {i18n.language === "en" ? "ES" : "EN"}
    </button>
  )
}
