from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import pymysql

router = APIRouter()

# --- MySQL connection ---
def get_db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",
        database="cropchain",
        cursorclass=pymysql.cursors.DictCursor,
    )

# --- Product Model ---
class Product(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float
    unit: str
    type: str
    stock: int
    img: str
    supermarket_id: int

# --- POST /products ---
@router.post("/products")
def add_product(product: Product):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("""
                INSERT INTO products (name, description, price, unit, type, stock, img, supermarket_id)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                product.name,
                product.description,
                product.price,
                product.unit,
                product.type,
                product.stock,
                product.img,
                product.supermarket_id
            ))
            db.commit()
            return {"message": "Product inserted"}
    finally:
        db.close()

# --- GET /products ---
@router.get("/products", response_model=List[Product])
def get_products():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM products")
            return cursor.fetchall()
    finally:
        db.close()

# --- GET /products/{id} ---- => detail of a product
@router.get("/products/{product_id}")
def get_product_by_id(product_id: int):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute ("SELECT * FROM products WHERE id =%s", (product_id,))
            result = cursor.fetchone()
            if not result:
                raise HTTPException(status_code=404, detail="product not found :(")
            return result
    finally:
        db.close()
