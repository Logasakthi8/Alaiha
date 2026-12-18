import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [["Home", "#home"], ["Our story", "#story"], ["Collections", "#collections"], ["Contact", "#visit"]];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={"nav" + (solid || open ? " solid" : "")}>
      <nav className="nav-left" aria-label="Main">
        {LINKS.slice(0, 2).map(([t, h]) => <a key={h} href={h}>{t}</a>)}
      </nav>
      <a href="#home" className="logo" aria-label="Alaiha Boutique">
        <span>ALAIHA</span><small>B O U T I Q U E</small>
      </a>
      <nav className="nav-right" aria-label="Main">
        {LINKS.slice(2).map(([t, h]) => <a key={h} href={h}>{t}</a>)}
      </nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      <div className={"mobile-menu" + (open ? " open" : "")}>
        {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </div>
    </header>
  );
}
