from wapp.Models import Brand, Product
from fastapi import APIRouter, Form, HTTPException, Body, Query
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


# --- Add Brands ---
@router.post("/brands")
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
@router.get("/brands", response_model=list[Brand])
def get_brands():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM brands")
            res = cursor.fetchall()
            if res:
                return res
            else:
                raise HTTPException(status_code=404, detail="Can not get brands")
                
    finally:
        db.close()

# --- Get brands/{brand.name)} ---
@router.get("/brands/{brand_name}", response_model=Brand)
def get_brand_by_name(brand_name: str):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM brands WHERE name = %s", (brand_name,))
            result = cursor.fetchone()
            if result: 
                return result
            else:
                raise HTTPException(status_code=404, detail="brand not found :(")
    finally:
        db.close()

# ---Get products from brand name ---
@router.get("/brands/{brand_name}/products", response_model=List[Product])
def get_product_by_brand(
    brand_name: str, 
    type: Optional[str] = Query(None, description ="Filter by product type")
):
    db = get_db()
    try:
        with db.cursor() as cursor:
            #get brandID from name
            cursor.execute("SELECT id FROM brands WHERE name = %s", (brand_name,))
            brand = cursor.fetchone()

            if not brand:
                raise HTTPException(status_code=404, detail = "brand not found")

            #query for products
            if type:
                cursor.execute("SELECT * FROM products WHERE supermarket_id = %s AND type = %s",
                               (brand["id"], type)
                               ) 
            else:
                cursor.execute(
                    "SELECT * FROM products WHERE supermarket_id = %s",
                    (brand["id"])
                )

            products = cursor.fetchall()
            return products
    finally:
        db.close()

#--- search for products in brand
@router.get("/brands/{brand_name}/search", response_model=List[Product])
def search_products_by_brand(
    brand_name: str,
    query: str = Query(..., description="Search query")
):
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Get brand ID
            cursor.execute("SELECT id FROM brands WHERE name = %s", (brand_name,))
            brand = cursor.fetchone()
            if not brand:
                raise HTTPException(status_code=404, detail="Brand not found")

            like_query = f"%{query.lower()}%"

            # Search products by name or description within the brand
            cursor.execute(
                """
                SELECT * FROM products
                WHERE supermarket_id = %s AND
                (LOWER(name) LIKE %s OR 
                LOWER(description) LIKE %s)
                """,
                (brand["id"], like_query, like_query)
            )
            results = cursor.fetchall()
            if not results:
                raise HTTPException(status_code=404, detail="Product not found for this brand")
            return results

    finally:
        db.close()
