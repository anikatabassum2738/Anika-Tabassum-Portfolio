import {useEffect, useState} from "react"
import Navbar from "./components/Navbar"

export default function App() {
  const [mounted, setMounted] = useState(false)

  const [navScrolled, setNavScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      setNavScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({behavior: "smooth",})
  }

  return (
    <div style={{
      background: "#07090f",
      minHeight: "100vh",
      color: "white",
    }}>
      <Navbar 
        navScrolled={navScrolled}
        scrollTo={scrollTo}
        mounted={mounted}
      />

      
    </div>
  )
}