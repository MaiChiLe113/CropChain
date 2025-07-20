from Models import Brand, Product
from fastapi import APIRouter, Form, HTTPException, Body, Query, Depends
from typing import List, Optional
import pymysql
import logging
from contextlib import contextmanager
import os
from functools import lru_cache

router = APIRouter()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# --- Database Configuration ---
@lru_cache()
def get_db_config():
    """Get database configuration from environment variables"""
    return {
        "host": os.getenv("DB_HOST", "localhost"),
        "user": os.getenv("DB_USER", "root"),
        "password": os.getenv("DB_PASSWORD", ""),
        "database": os.getenv("DB_NAME", "cropchain"),
        "charset": "utf8mb4",
        "cursorclass": pymysql.cursors.DictCursor,
        "autocommit": False
    }

@contextmanager
def get_db_connection():
    """Context manager for database connections"""
    connection = None
    try:
        config = get_db_config()
        connection = pymysql.connect(**config)
        yield connection
    except pymysql.Error as e:
        logger.error(f"Database error: {e}")
        if connection:
            connection.rollback()
        raise HTTPException(status_code=500, detail="Database connection error")
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        if connection:
            connection.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")
    finally:
        if connection:
            connection.close()

# --- Helper Functions ---
def validate_brand_exists(cursor, brand_name: str) -> dict:
    """Validate that a brand exists and return its data"""
    cursor.execute("SELECT id, name FROM brands WHERE name = %s", (brand_name,))
    brand = cursor.fetchone()
    if not brand:
        raise HTTPException(status_code=404, detail=f"Brand '{brand_name}' not found")
    return brand

# --- Brand Endpoints ---
@router.post("/brands", status_code=201)
def add_brands(brands: List[Brand] = Body(...)):
    """Add multiple brands to the database"""
    if not brands:
        raise HTTPException(status_code=400, detail="No brands provided")
    
    with get_db_connection() as db:
        try:
            with db.cursor() as cursor:
                # Check for existing brands to avoid duplicates
                brand_names = [brand.name for brand in brands]
                placeholders = ",".join(["%s"] * len(brand_names))
                cursor.execute(
                    f"SELECT name FROM brands WHERE name IN ({placeholders})",
                    brand_names
                )
                existing_brands = {row['name'] for row in cursor.fetchall()}
                
                # Filter out existing brands
                new_brands = [brand for brand in brands if brand.name not in existing_brands]
                
                if not new_brands:
                    return {
                        "message": "No new brands to add",
                        "existing_brands": list(existing_brands)
                    }
                
                # Insert new brands
                brand_data = [
                    (brand.name, brand.description, brand.img) 
                    for brand in new_brands
                ]
                cursor.executemany(
                    "INSERT INTO brands (name, description, img) VALUES (%s, %s, %s)",
                    brand_data
                )
                db.commit()
                
                return {
                    "message": f"Successfully added {len(new_brands)} brands",
                    "added_brands": [brand.name for brand in new_brands],
                    "skipped_existing": list(existing_brands)
                }
        except pymysql.IntegrityError as e:
            logger.error(f"Integrity error while adding brands: {e}")
            raise HTTPException(status_code=400, detail="Duplicate brand name or invalid data")

@router.get("/brands", response_model=List[Brand])
def get_brands(
    limit: int = Query(100, ge=1, le=1000, description="Number of brands to return"),
    offset: int = Query(0, ge=0, description="Number of brands to skip")
):
    """Get all brands with pagination"""
    with get_db_connection() as db:
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT * FROM brands ORDER BY name LIMIT %s OFFSET %s",
                (limit, offset)
            )
            brands = cursor.fetchall()
            
            if not brands and offset == 0:
                raise HTTPException(status_code=404, detail="No brands found")
            
            return brands

@router.get("/brands/{brand_name}", response_model=Brand)
def get_brand_by_name(brand_name: str):
    """Get a specific brand by name"""
    with get_db_connection() as db:
        with db.cursor() as cursor:
            brand = validate_brand_exists(cursor, brand_name)
            cursor.execute("SELECT * FROM brands WHERE name = %s", (brand_name,))
            result = cursor.fetchone()
            return result

@router.get("/brands/{brand_name}/products", response_model=List[Product])
def get_products_by_brand(
    brand_name: str,
    product_type: Optional[str] = Query(None, alias="type", description="Filter by product type"),
    limit: int = Query(100, ge=1, le=1000, description="Number of products to return"),
    offset: int = Query(0, ge=0, description="Number of products to skip")
):
    """Get products from a specific brand with optional filtering and pagination"""
    with get_db_connection() as db:
        with db.cursor() as cursor:
            # Validate brand exists
            brand = validate_brand_exists(cursor, brand_name)
            
            # Build query based on filters
            base_query = "SELECT * FROM products WHERE brand_id = %s"
            params = [brand["id"]]
            
            if product_type:
                base_query += " AND type = %s"
                params.append(product_type)
            
            base_query += " ORDER BY name LIMIT %s OFFSET %s"
            params.extend([limit, offset])
            
            cursor.execute(base_query, params)
            products = cursor.fetchall()
            
            return products

@router.get("/brands/{brand_name}/search", response_model=List[Product])
def search_products_by_brand(
    brand_name: str,
    query: str = Query(..., min_length=1, description="Search query (minimum 1 character)"),
    limit: int = Query(50, ge=1, le=500, description="Number of results to return"),
    offset: int = Query(0, ge=0, description="Number of results to skip")
):
    """Search for products within a specific brand"""
    with get_db_connection() as db:
        with db.cursor() as cursor:
            # Validate brand exists
            brand = validate_brand_exists(cursor, brand_name)
            
            # Sanitize search query
            search_term = f"%{query.strip().lower()}%"
            
            # Search products by name or description within the brand
            cursor.execute(
                """
                SELECT * FROM products
                WHERE brand_id = %s AND 
                (LOWER(name) LIKE %s OR LOWER(description) LIKE %s)
                ORDER BY 
                    CASE 
                        WHEN LOWER(name) LIKE %s THEN 1 
                        ELSE 2 
                    END,
                    name
                LIMIT %s OFFSET %s
                """,
                (brand["id"], search_term, search_term, f"%{query.strip().lower()}%", limit, offset)
            )
            
            results = cursor.fetchall()
            
            if not results and offset == 0:
                raise HTTPException(
                    status_code=404, 
                    detail=f"No products found matching '{query}' for brand '{brand_name}'"
                )
            
            return results

# --- Additional utility endpoints ---
@router.get("/brands/{brand_name}/stats")
def get_brand_stats(brand_name: str):
    """Get statistics for a specific brand"""
    with get_db_connection() as db:
        with db.cursor() as cursor:
            # Validate brand exists
            brand = validate_brand_exists(cursor, brand_name)
            
            # Get product count
            cursor.execute(
                "SELECT COUNT(*) as total_products FROM products WHERE brand_id = %s",
                (brand["id"],)
            )
            total_products = cursor.fetchone()["total_products"]
            
            # Get product types
            cursor.execute(
                "SELECT type, COUNT(*) as count FROM products WHERE brand_id = %s GROUP BY type",
                (brand["id"],)
            )
            product_types = cursor.fetchall()
            
            return {
                "brand_name": brand_name,
                "total_products": total_products,
                "product_types": product_types
            }

@router.delete("/brands/{brand_name}", status_code=204)
def delete_brand(brand_name: str):
    """Delete a brand and all its products (use with caution)"""
    with get_db_connection() as db:
        try:
            with db.cursor() as cursor:
                # Validate brand exists
                brand = validate_brand_exists(cursor, brand_name)
                
                # Delete products first (due to foreign key constraint)
                cursor.execute("DELETE FROM products WHERE brand_id = %s", (brand["id"],))
                
                # Delete brand
                cursor.execute("DELETE FROM brands WHERE id = %s", (brand["id"],))
                
                db.commit()
                logger.info(f"Brand '{brand_name}' and all its products deleted successfully")
                
        except Exception as e:
            logger.error(f"Error deleting brand '{brand_name}': {e}")
            raise HTTPException(status_code=500, detail="Failed to delete brand")