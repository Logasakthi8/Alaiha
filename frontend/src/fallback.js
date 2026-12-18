// Used if the Flask API is not running, so the demo still shows a catalogue.
const P = (id, name, collection, category, price, sizes, colors) =>
  ({ id, name, collection, category, price, sizes, colors, image: `/images/${id}.jpg` });
export default [
  P("saree-1", "Banarasi Silk Saree", "traditional", "Sarees", 18500, ["Free size"], ["Burgundy", "Gold"]),
  P("saree-2", "Kanjivaram Festive Saree", "traditional", "Sarees", 24500, ["Free size"], ["Emerald", "Gold"]),
  P("lehenga-1", "Embroidered Lehenga", "traditional", "Festive", 42000, ["S", "M", "L"], ["Ivory", "Rose"]),
  P("anarkali-1", "Anarkali Festive Set", "traditional", "Ethnic wear", 12900, ["S", "M", "L", "XL"], ["Champagne"]),
  P("kurta-1", "Handloom Kurta Set", "traditional", "Ethnic wear", 6800, ["S", "M", "L"], ["Ivory", "Burgundy"]),
  P("suit-1", "Chanderi Salwar Suit", "traditional", "Ethnic wear", 8900, ["S", "M", "L"], ["Sage", "Gold"]),
  P("dress-1", "Satin Midi Dress", "contemporary", "Dresses", 7900, ["XS", "S", "M", "L"], ["Champagne", "Black"]),
  P("dress-2", "Wrap Evening Dress", "contemporary", "Dresses", 9800, ["S", "M", "L"], ["Burgundy"]),
  P("dress-3", "Linen Summer Dress", "contemporary", "Everyday", 5400, ["XS", "S", "M", "L"], ["Ivory", "Sand"]),
  P("blazer-1", "Tailored Blazer Set", "contemporary", "Western wear", 11500, ["S", "M", "L"], ["Espresso", "Ivory"]),
  P("gown-1", "Draped Evening Gown", "contemporary", "Dresses", 16500, ["S", "M", "L"], ["Burgundy"]),
  P("top-1", "Silk Blouse & Trousers", "contemporary", "Western wear", 8200, ["S", "M", "L"], ["Ivory"]),
];
