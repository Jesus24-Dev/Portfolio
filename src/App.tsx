import { useLocation } from "react-router-dom"
import { Routes, Route } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import AboutMe from "./components/AboutMe"
import Projects from "./components/Projects"
import Stats from "./components/Stats"
import Skills from "./components/Skills"
import Contact from "./components/Contact"
import ProjectDetail from "./components/ProjectDetail"
import NotFound from "./components/NotFound"
import ScrollToTop from "./components/ScrollToTop"
import Footer from "./components/Footer"

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Home />
        <AboutMe />
        <Stats />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}
