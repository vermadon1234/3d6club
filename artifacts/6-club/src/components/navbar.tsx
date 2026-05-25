import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="text-2xl tracking-[0.2em] font-light text-primary uppercase">
          6 CLUB
        </Link>
        <div className="hidden md:flex items-center gap-10 text-sm tracking-widest text-foreground/80 uppercase">
          <a href="#about" onClick={scrollToSection("about")} className="hover:text-primary transition-colors">About</a>
          <a href="#benefits" onClick={scrollToSection("benefits")} className="hover:text-primary transition-colors">Benefits</a>
          <a href="#experience" onClick={scrollToSection("experience")} className="hover:text-primary transition-colors">Experience</a>
          <a href="#apply" onClick={scrollToSection("apply")} className="text-primary hover:text-white transition-colors border border-primary/30 px-6 py-2">Apply</a>
        </div>
      </div>
    </motion.nav>
  );
}
