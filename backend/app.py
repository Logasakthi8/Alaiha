import os, re
from datetime import datetime, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from seed_data import PRODUCTS

load_dotenv()
app = Flask(__name__)
CORS(app)

db = None
if os.getenv("MONGO_URI"):
    from pymongo import MongoClient
    db = MongoClient(os.getenv("MONGO_URI"))[os.getenv("DB_NAME", "alaiha")]
    if db.products.count_documents({}) == 0:
        db.products.insert_many([dict(p) for p in PRODUCTS])

MEM = {"products": [dict(p) for p in PRODUCTS], "inquiries": [], "appointments": []}

def all_products():
    if db is None:
        return MEM["products"]
    return list(db.products.find({}, {"_id": 0}))

def save(kind, doc):
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    if db is None:
        MEM[kind].append(doc)
    else:
        db[kind].insert_one(dict(doc))

def admin_ok():
    return request.headers.get("X-Admin-Token") == os.getenv("ADMIN_TOKEN", "change-me")

def clean(v, n=300):
    return re.sub(r"\s+", " ", str(v or "")).strip()[:n]

@app.get("/api/products")
def list_products():
    c = request.args.get("collection")
    items = all_products()
    return jsonify([p for p in items if not c or p["collection"] == c])

@app.get("/api/products/<pid>")
def one_product(pid):
    for p in all_products():
        if p["id"] == pid:
            return jsonify(p)
    return jsonify(error="Product not found"), 404

@app.get("/api/collections")
def collections():
    return jsonify([{"id": "traditional", "name": "The Traditional Edit"},
                    {"id": "contemporary", "name": "The Contemporary Edit"}])

def form_post(kind, required):
    d = request.get_json(silent=True) or {}
    if d.get("website"):  # honeypot field: bots fill it, people never see it
        return jsonify(ok=True)
    doc = {k: clean(d.get(k)) for k in required + ["message", "product"]}
    missing = [k for k in required if not doc[k]]
    if missing:
        return jsonify(error="Please fill in: " + ", ".join(missing)), 400
    save(kind, doc)
    return jsonify(ok=True), 201

@app.post("/api/inquiries")
def inquiry():
    return form_post("inquiries", ["name", "phone"])

@app.post("/api/appointments")
def appointment():
    return form_post("appointments", ["name", "phone", "date"])

@app.post("/api/admin/products")
def add_product():
    if not admin_ok():
        return jsonify(error="Unauthorized"), 401
    d = request.get_json(silent=True) or {}
    if not d.get("id") or not d.get("name"):
        return jsonify(error="id and name are required"), 400
    if db is None:
        MEM["products"].append(d)
    else:
        db.products.insert_one(dict(d))
    return jsonify(ok=True), 201

@app.put("/api/admin/products/<pid>")
def edit_product(pid):
    if not admin_ok():
        return jsonify(error="Unauthorized"), 401
    d = request.get_json(silent=True) or {}
    if db is None:
        for p in MEM["products"]:
            if p["id"] == pid:
                p.update(d)
    else:
        db.products.update_one({"id": pid}, {"$set": d})
    return jsonify(ok=True)

@app.delete("/api/admin/products/<pid>")
def del_product(pid):
    if not admin_ok():
        return jsonify(error="Unauthorized"), 401
    if db is None:
        MEM["products"] = [p for p in MEM["products"] if p["id"] != pid]
    else:
        db.products.delete_one({"id": pid})
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(port=5000, debug=True)
