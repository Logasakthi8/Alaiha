import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// The Silk Entrance: two silk panels part, the logo draws in letter by letter, then the image settles.
export default function Hero() {
  const root = useRef(null);
  const [done, setDone] = useState(false);
  const skip = useRef(() => {});

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) { gsap.set(".silk", { display: "none" }); gsap.set(".ink", { opacity: 1 }); setDone(true); return; }
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => setDone(true) });
      tl.set(".ink", { opacity: 0 })
        .from(".silk-fold", { scaleY: 0.6, duration: 1.2, stagger: 0.1, transformOrigin: "top" })
        .from(".intro-logo span", { yPercent: 110, opacity: 0, stagger: 0.07, duration: 0.7, ease: "power2.out" }, "-=0.3")
        .from(".intro-logo small", { opacity: 0, letterSpacing: "1.2em", duration: 0.8 }, "-=0.2")
        .to(".silk-l", { xPercent: -101, duration: 1.4 }, "+=0.3")
        .to(".silk-r", { xPercent: 101, duration: 1.4 }, "<")
        .to(".intro-logo", { opacity: 0, duration: 0.5 }, "<")
        .fromTo(".hero-img", { scale: 1.12 }, { scale: 1, duration: 3, ease: "power2.out" }, "<")
        .to(".ink", { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power2.out" }, "-=1.6")
        .set(".silk", { display: "none" });
      skip.current = () => tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={root}>
      <div className="hero-img" />
      <div className="hero-veil" />
      <div className="hero-copy">
        <p className="ink eyebrow">A world of timeless style</p>
        <h1 className="ink">Elegance, woven<br />into <em>every story.</em></h1>
        <p className="ink sub">Traditional craftsmanship. Contemporary expression.</p>
        <a className="ink btn light" href="#collections">Explore collections</a>
      </div>
      {!done && (
        <>
          <div className="silk silk-l"><i className="silk-fold" /><i className="silk-fold" /><i className="silk-fold" /></div>
          <div className="silk silk-r"><i className="silk-fold" /><i className="silk-fold" /><i className="silk-fold" /></div>
          <div className="intro-logo silk-logo" aria-hidden="true">
            <div>{"ALAIHA".split("").map((c, i) => <span key={i}>{c}</span>)}</div>
            <small>BOUTIQUE</small>
          </div>
          <button className="skip" onClick={() => skip.current()}>Skip intro</button>
        </>
      )}
    </section>
  );
}
