import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// The stitch line draws itself as the section scrolls through.
export default function Story() {
  const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".stitch", { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
      });
      gsap.fromTo(".story-img", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "power3.out",
        scrollTrigger: { trigger: ".story-img", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="story" ref={root}>
      <div className="story-img ph"><span>Atelier photograph</span></div>
      <div className="story-text">
        <h2>The beauty of craftsmanship</h2>
        <p>Every Alaiha piece starts with a fabric chosen by hand. Our sarees and festive wear are cut to keep the weave and the embroidery the way the artisan made them. Our dresses and western pieces are tailored to move with you.</p>
        <p>We look closely at the details: the hem, the lining, the way a border falls. That care is what you feel when you put an outfit on.</p>
        <svg className="stitch-svg" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
          <path className="stitch" pathLength="1" d="M0 20 C 60 0, 100 40, 160 20 S 260 0, 320 20 S 380 30, 400 20" />
        </svg>
      </div>
    </section>
  );
}
