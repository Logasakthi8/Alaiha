import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Story from "./components/Story.jsx";
import Collections from "./components/Collections.jsx";
import Transform from "./components/Transform.jsx";
import Visit from "./components/Visit.jsx";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  const wa = import.meta.env.VITE_WHATSAPP || "919999999999";
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Collections />
        <Transform />
        <Visit />
      </main>
      <footer className="footer">
        <div className="logo"><span>ALAIHA</span><small>B O U T I Q U E</small></div>
        <p>Elegance, woven into every story.</p>
        <p className="meta"> © {new Date().getFullYear()} Alaiha Boutique</p>
      </footer>
      <a className="wa-fab" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
    </>
  );
}
