import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import AboutMe from "./components/AboutMe"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Contact from "./components/Contact"
import ProjectDetail from "./components/ProjectDetail"
import Footer from "./components/Footer"

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen">
            <Navbar />
            <main>
              <Home />
              <AboutMe />
              <Projects />
              <Skills />
              <Contact />
            </main>
            <Footer />
          </div>
        }
      />
      <Route path="/project/:id" element={<ProjectDetail />} />
    </Routes>
  )
}
