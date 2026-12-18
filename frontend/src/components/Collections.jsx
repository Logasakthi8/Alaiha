import { useEffect, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import fallback from "../fallback.js";

const WA = import.meta.env.VITE_WHATSAPP || "919999999999";
const wa = (p) => `https://wa.me/${WA}?text=${encodeURIComponent(`Hello Alaiha, I'd like to enquire about "${p.name}".`)}`;

function Card({ p, onOpen }) {
  const [ok, setOk] = useState(true);
  return (
    <article className="card">
      <button className="card-img" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
        {ok && <img src={p.image} alt={p.name} loading="lazy" onError={() => setOk(false)} />}
        {!ok && <span className="ph-name">{p.name}</span>}
      </button>
      <div className="card-body">
        <p className="cat">{p.category}</p>
        <h3>{p.name}</h3>
        <p className="price">₹{p.price.toLocaleString("en-IN")}</p>
        <a className="enq" href={wa(p)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp</a>
      </div>
    </article>
  );
}

function Detail({ p, onClose }) {
  if (!p) return null;
  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-img"><img src={p.image} alt={p.name} onError={(e) => (e.target.style.display = "none")} /></div>
        <div>
          <p className="cat">{p.category}</p>
          <h3>{p.name}</h3>
          <p className="price">₹{p.price.toLocaleString("en-IN")}</p>
          <p><b>Sizes:</b> {p.sizes.join(", ")}</p>
          <p><b>Colours:</b> {p.colors.join(", ")}</p>
          <a className="btn dark" href={wa(p)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

export default function Collections() {
  const [items, setItems] = useState(fallback);
  const [tab, setTab] = useState("traditional");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setItems(d)).catch(() => {});
  }, []);
  const list = useMemo(() => items.filter((p) => p.collection === tab), [items, tab]);

  return (
    <section id="collections" className={"collections " + tab}>
      <div className="col-head">
        <h2>{tab === "traditional" ? "Tradition, reimagined." : "Modern. Confident. Timeless."}</h2>
        <p>{tab === "traditional" ? "Sarees, ethnic wear and festive looks." : "Dresses, western wear and everyday elegance."}</p>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === "traditional"} onClick={() => setTab("traditional")}>The Traditional Edit</button>
          <button role="tab" aria-selected={tab === "contemporary"} onClick={() => setTab("contemporary")}>The Contemporary Edit</button>
        </div>
      </div>
      <div className="grid">{list.map((p) => <Card key={p.id} p={p} onOpen={setOpen} />)}</div>
      <Detail p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
