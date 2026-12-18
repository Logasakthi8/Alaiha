import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// The Art of Transformation: a pinned section where the sketch crossfades into the finished outfit.
export default function Transform() {
  const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(".finished", { opacity: 1 }); return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=1200", scrub: 0.6, pin: true } });
      tl.fromTo(".sketch-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "none" })
        .to(".finished", { opacity: 1, duration: 1, ease: "none" })
        .to(".sketch-line", { opacity: 0.15, duration: 0.6 }, "<");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="transform" ref={root}>
      <div className="transform-text">
        <h2>Made with your story</h2>
        <p>Bring a reference, a fabric or an idea. We sketch it, fit it and finish it. Ask about custom tailoring and personalised designs when you visit.</p>
      </div>
      <div className="stage">
        <div className="finished ph" style={{ backgroundImage: "url(/images/dress-2.jpg)" }}><span>Finished outfit</span></div>
        <svg className="sketch" viewBox="0 0 200 300" aria-hidden="true">
          <g className="sketch-line" pathLength="1" fill="none" stroke="#A77B52" strokeWidth="1.6" strokeLinecap="round" style={{ strokeDasharray: 1 }}>
            <path pathLength="1" d="M88 30 Q100 22 112 30 L116 70 Q126 80 140 120 L160 280 Q100 292 40 280 L60 120 Q74 80 84 70 Z" />
            <path pathLength="1" d="M84 70 Q100 86 116 70" />
            <path pathLength="1" d="M70 150 Q100 170 130 150" />
          </g>
        </svg>
      </div>
    </section>
  );
}
