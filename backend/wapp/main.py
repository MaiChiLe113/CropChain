from wapp.routers import purchases
from wapp.routers import search
from wapp.routers import products
from wapp.routers import brands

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


# --- Mount purchases router ---
app.include_router(purchases.router, prefix="/api")

# --- Mount search router ---
app.include_router(search.router, prefix="/api")

# --- Mount products router ---
app.include_router(products.router, prefix="/api")

# --- Mount brands router ---
app.include_router(brands.router, prefix="/api")

