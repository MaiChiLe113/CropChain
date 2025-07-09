from routers import purchases
from routers import search

from fastapi import FastAPI, Form, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import pymysql

from fastapi import APIRouter

router = APIRouter()
app = FastAPI()

# --- CORS Middleware ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Database Connection ---
def get_db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",
        database="cropchain",
        cursorclass=pymysql.cursors.DictCursor,
    )

# --- Root ---
@app.get("/")
def home():
    return {"message": "Welcome to CropChain API"}

# --- Signup ---
@app.post("/signup")
def signup(email: str = Form(...), password: str = Form(...), role: str = Form("user")):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
            if cursor.fetchone():
                raise HTTPException(status_code=400, detail="Email already exists")
            cursor.execute(
                "INSERT INTO users (email, password, role) VALUES (%s, %s, %s)",
                (email, password, role),
            )
            db.commit()
        return {"message": "Signup successful", "email": email, "role": role}
    finally:
        db.close()

# --- Login ---
@app.post("/login")
def login(email: str = Form(...), password: str = Form(...)):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT * FROM users WHERE email = %s AND password = %s",
                (email, password),
            )
            user = cursor.fetchone()
            if not user:
                raise HTTPException(status_code=401, detail="Invalid credentials")
        return {
            "message": "Login successful",
            "email": user["email"],
            "role": user["role"],
        }
    finally:
        db.close()

# --- Product Model ---
class Product(BaseModel):
    name: str
    description: Optional[str] = ""
    price: float
    unit: str
    type: str
    stock: int
    img: str
    supermarket_id: int

# --- Add Products ---
@router.post("/products")
def add_product(product: dict):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("""
                INSERT INTO products (id, title, price, unit, image, seller)
                VALUES (%s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE title=%s, price=%s, unit=%s, image=%s, seller=%s
            """, (
                product["id"], product["title"], product["price"], product.get("unit", "unit"),
                product.get("image", ""), product["seller"],
                product["title"], product["price"], product.get("unit", "unit"),
                product.get("image", ""), product["seller"]
            ))
            db.commit()
            return {"message": "Product inserted/updated"}
    finally:
        db.close()


# --- Get Products ---
@app.get("/products")
def get_products():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM products")
            return cursor.fetchall()
    finally:
        db.close()

# --- Brand Model ---
class Brand(BaseModel):
    name: str
    description: Optional[str] = ""
    img: str

# --- Add Brands ---
@app.post("/brands")
def add_brands(brands: List[Brand] = Body(...)):
    db = get_db()
    try:
        with db.cursor() as cursor:
            for brand in brands:
                cursor.execute(
                    "INSERT INTO brands (name, description, img) VALUES (%s, %s, %s)",
                    (brand.name, brand.description, brand.img),
                )
            db.commit()
        return {"message": "Brands added successfully"}
    finally:
        db.close()

# --- Get Brands ---
@app.get("/brands")
def get_brands():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM brands")
            return cursor.fetchall()
    finally:
        db.close()

# --- Mount purchases router ---
app.include_router(purchases.router, prefix="/api")

# --- Mount search router ---
app.include_router(search.router, prefix="/api")
