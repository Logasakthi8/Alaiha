# Alaiha Boutique — demo website

React + Vite frontend (GSAP, Lenis) and a Flask backend. Works with or without MongoDB.

## Run it

Backend (terminal 1):
    cd backend
    python -m venv venv && source venv/bin/activate     # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env                                  # optional: add MONGO_URI
    python app.py                                         # http://localhost:5000

Frontend (terminal 2):
    cd frontend
    cp .env.example .env                                  # set VITE_WHATSAPP
    npm install
    npm run dev                                           # http://localhost:5173

## Sample images
Put free photos from Pexels or Unsplash in frontend/public/images/ with these names:
hero.jpg, story.jpg, saree-1, saree-2, lehenga-1, anarkali-1, kurta-1, suit-1,
dress-1, dress-2, dress-3, blazer-1, gown-1, top-1 (all .jpg, portrait, about 900x1200).
Any missing image shows an elegant gradient instead, so the site never looks broken.
(Hero and story can be landscape/portrait of any size.)

## Admin API (send header X-Admin-Token = ADMIN_TOKEN from .env)
POST /api/admin/products, PUT/DELETE /api/admin/products/<id>
