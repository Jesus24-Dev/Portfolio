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
          <button
            onClick={() => scrollTo("home")}
            className="text-xl font-bold text-denim-400 hover:text-denim-300 transition-colors"
          >
            Portfolio
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-denim-200 hover:text-white transition-colors capitalize"
              >
                {t(`nav.${item}`)}
              </button>
            ))}
            <LanguageSwitcher />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-denim-200 hover:text-white"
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
              className="block w-full text-left text-denim-200 hover:text-white transition-colors capitalize py-2"
            >
              {t(`nav.${item}`)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
