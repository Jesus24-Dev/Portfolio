import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Menu, X } from "lucide-react"
import { cn } from "../lib/utils"
import LanguageSwitcher from "./LanguageSwitcher"

const navItems = ["home", "about", "projects", "skills", "contact"] as const

export default function Navbar() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-denim-950/80 backdrop-blur-md border-b border-denim-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Jesus24-Dev"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <img
                src="/me.jpg"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-denim-500 hover:border-denim-400 transition-colors"
              />
            </a>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">
                {t("home.name")}
              </p>
              <p className="text-xs text-denim-400">
                {t("home.profession")}
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="relative text-denim-200 hover:text-white transition-colors capitalize cursor-pointer group"
              >
                {t(`nav.${item}`)}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-denim-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <LanguageSwitcher />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-denim-200 hover:text-white cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          isOpen ? "max-h-80" : "max-h-0"
        )}
      >
        <div className="px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="relative block w-full text-left text-denim-200 hover:text-white transition-colors capitalize py-2 cursor-pointer group"
            >
              {t(`nav.${item}`)}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-denim-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
