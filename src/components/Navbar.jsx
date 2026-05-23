import { FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const NAV_LINKS = [
    { label: "#home", id: "home" },
    { label: "#about", id: "about" },
    { label: "#projects", id: "projects" },
    { label: "#contact", id: "contact" }
]

export default function Navbar({ navScrolled, scrollTo, mounted }) {
    const iconStyle ={
        color: "#9ca3af",
        transition: "all 0.3s ease",
        display: "inline-flex",
        alignItems: "center",
        cursor: "pointer",
    }

    const handleEnter = (e) => {
        e.currentTarget.style.color = "#8487f0"
        e.currentTarget.style.transform = "translateY(-3px)"
        e.currentTarget.style.transition = "all 0.3s ease"
    }

    const handleLeave = (e) => {
        e.currentTarget.style.color = "#9ca3af"
        e.currentTarget.style.transform = "translateY(0)"
        e.currentTarget.style.transition = "all 0.3s ease"
    }

    return (
        <header style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            background: navScrolled 
                ? "rgba(7, 9, 15, 0.95)"
                : "transparent",
            backdropFilter: navScrolled
                ? "blur(16px)"
                : "none",
            borderBottom: navScrolled
                ? "1px solid rgba(255, 255, 255, 0.05)"
                : "1px solid transparent",
            transition: "all 0.35s",
            animation: mounted
                ? "fadeDown 0.5s ease forwards"
                : "none",
        }}>
        <div style={{
            maxWidth: 860,
            margin: "0 auto",
            padding: "0 32px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
        }}>
            {/* Logo */}
            <button 
                onClick={() => scrollTo("home")}
                style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                }}>
                <span
                    style={{
                        fontWeight: 800,
                        fontSize: 18,
                        color: "#e2e8f0",
                    }}>
                        Anika Tabassum
                    <span style={{ color: "#6366f1"}}>.</span>
                </span>
            </button>

            {/* Navigation Links */}
            <nav>
                {NAV_LINKS.map(({ label, id}) => (
                    <button 
                        key={id}
                        onClick={() => scrollTo(id)}
                        style={iconStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave} 
                        style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "#9ca3af",
                            fontSize: 16,
                            marginLeft: 24,
                            
                        }}>
                        {label}
                    </button>
                ))}
            </nav>
            {/* Social Icons */}
            <div
                style={{
                    display: "flex",
                    gap: 16,
                }}>
                    <a href="mailto:anikatabassum2738@gmail.com" style={iconStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
                        <FiMail size={18}  />
                    </a>
                    <a href="https://github.com/anikatabassum2738" target="_blank" style={iconStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
                        <FaGithub size={18}  />
                    </a>
                    <a href="https://www.linkedin.com/in/anikatabassum2738/" target="_blank" style={iconStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
                        <FaLinkedin size={18}  />
                    </a>
                </div>
        </div>
        </header>

    )
}