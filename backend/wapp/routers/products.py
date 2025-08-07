from fastapi import APIRouter, HTTPException, Query
from Models import Product
from typing import List, Optional
import pymysql
from pydantic import BaseModel
from typing import Optional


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

class ProductMarketUpdate(BaseModel):
    displayOnMarket: Optional[bool] = None
    availability: Optional[str] = None
    market_ready: Optional[bool] = None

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
@router.patch("/products/{product_id}")
def update_product_market_status(product_id: int, update_data: ProductMarketUpdate):
    """Update product market display status"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Check if product exists
            cursor.execute("SELECT id FROM products WHERE id = %s", (product_id,))
            if not cursor.fetchone():
                raise HTTPException(status_code=404, detail="Product not found")
            if update_data.displayOnMarket is not None:
                if update_data.displayOnMarket:
                    # Make product available on market
                    cursor.execute("""
                        UPDATE products 
                        SET stock = CASE WHEN stock = 0 THEN 1 ELSE stock END
                        WHERE id = %s
                    """, (product_id,))
                else:
                    # Hide product from market (set stock to 0)
                    cursor.execute("""
                        UPDATE products 
                        SET stock = 0
                        WHERE id = %s
                    """, (product_id,))
                
                db.commit()
                
                return {
                    "success": True,
                    "message": "Product market status updated successfully",
                    "product_id": product_id,
                    "display_on_market": update_data.displayOnMarket
                }
            
            return {"message": "No updates provided"}
            
    finally:
        db.close()

# Add this endpoint to get products that completed trace
@router.get("/products/supplier-completed")
def get_supplier_completed_products():
    """Get products that have completed the trace process (reached Market stage)"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Find products that have reached the Market stage
            query = """
            SELECT DISTINCT p.*, b.name as brand_name
            FROM products p
            JOIN traceability_events te ON p.id = te.product_id
            LEFT JOIN brands b ON p.brand_id = b.id
            WHERE te.stage = 'Market' OR te.is_market_milestone = 1
            ORDER BY p.id
            """
            
            cursor.execute(query)
            products = cursor.fetchall()
            
            # Format products for frontend
            formatted_products = []
            for product in products:
                formatted_products.append({
                    "id": product['id'],
                    "name": product['name'],
                    "description": product['description'] or f"Premium {product['name']} with completed supply chain trace",
                    "price": float(product['price']),
                    "image": product['img'] or "/placeholder-image.jpg",
                    "displayOnMarket": product['stock'] > 0,  # Use stock to determine market display
                    "traceCompleted": True,
                    "supplier": product.get('brand_name', 'WinEco'),
                    "stock": product['stock']
                })
            
            return formatted_products
            
    finally:
        db.close()