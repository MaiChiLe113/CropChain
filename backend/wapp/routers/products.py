from fastapi import APIRouter, HTTPException, Query
from wapp.Models import Product
from typing import List, Optional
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
def get_products(type: Optional[str] = Query(None, description="Filter by product type")):
    db = get_db()
    try:
        with db.cursor() as cursor:
            if type and type.lower() != "all":
                cursor.execute("SELECT * FROM products WHERE type = %s", (type,))
            else:
                cursor.execute("SELECT * FROM products")

            result = cursor.fetchall()
            if not result:
                raise HTTPException(status_code=404, detail="product not found :(")
            return result
    finally:
        db.close()

# --- GET /products/{id} ---- => detail of a product
@router.get("/products/{product_id}", response_model=Product)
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
