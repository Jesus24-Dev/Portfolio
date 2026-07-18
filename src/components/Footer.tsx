import { Code2, Globe, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-denim-800/50 bg-denim-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-denim-400 text-sm">
            &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: Code2, href: "https://github.com" },
              { icon: Globe, href: "https://linkedin.com" },
              { icon: Mail, href: "mailto:email@example.com" },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-denim-400 hover:text-denim-300 transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
