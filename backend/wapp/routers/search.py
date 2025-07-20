from fastapi import APIRouter, Query, HTTPException
import pymysql
from Models import SearchResults
import logging
from contextlib import contextmanager
import os
from functools import lru_cache
from typing import Optional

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
        raise HTTPException(status_code=500, detail="Database connection error")
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")
    finally:
        if connection:
            connection.close()

@router.get("/search", response_model=SearchResults)
def search_products(
    query: str = Query(..., min_length=1, description="Search query"),
    limit: int = Query(50, ge=1, le=500, description="Number of results to return"),
    offset: int = Query(0, ge=0, description="Number of results to skip"),
    brand_id: Optional[int] = Query(None, description="Filter by specific brand ID"),
    product_type: Optional[str] = Query(None, alias="type", description="Filter by product type"),
    min_price: Optional[float] = Query(None, ge=0, description="Minimum price filter"),
    max_price: Optional[float] = Query(None, ge=0, description="Maximum price filter")
):
    """
    Global search across all products and brands with advanced filtering.
    Ordered by relevance (name matches first) then by ID.
    """
    with get_db_connection() as db:
        with db.cursor() as cursor:
            # Build dynamic search query
            search_term = f"%{query.strip().lower()}%"
            
            base_sql = """
                SELECT
                    p.id AS product_id,
                    p.name,
                    p.description,
                    p.price,
                    p.unit,
                    p.type,
                    p.stock,
                    p.img,
                    b.id AS brand_id,
                    b.name AS brand_name,
                    b.description AS brand_description,
                    b.img AS brand_img,
                    CASE 
                        WHEN LOWER(p.name) LIKE %s THEN 1
                        WHEN LOWER(b.name) LIKE %s THEN 2
                        WHEN LOWER(p.description) LIKE %s THEN 3
                        ELSE 4
                    END as relevance_score
                FROM products p
                JOIN brands b ON p.brand_id = b.id
                WHERE (
                    LOWER(p.name) LIKE %s OR
                    LOWER(p.description) LIKE %s OR
                    LOWER(b.name) LIKE %s OR
                    LOWER(b.description) LIKE %s
                )
            """
            
            params = [search_term, search_term, search_term, 
                     search_term, search_term, search_term, search_term]
            
            # Add optional filters
            if brand_id:
                base_sql += " AND b.id = %s"
                params.append(brand_id)
            
            if product_type:
                base_sql += " AND p.type = %s"
                params.append(product_type)
                
            if min_price is not None:
                base_sql += " AND p.price >= %s"
                params.append(min_price)
                
            if max_price is not None:
                base_sql += " AND p.price <= %s"
                params.append(max_price)
            
            # Add ordering and pagination
            base_sql += """
                ORDER BY relevance_score, p.id
                LIMIT %s OFFSET %s
            """
            params.extend([limit, offset])
            
            cursor.execute(base_sql, params)
            results = cursor.fetchall()
            
            if not results and offset == 0:
                raise HTTPException(
                    status_code=404, 
                    detail=f"No results found for '{query}'"
                )
            
            # Process results to separate brands and products
            brand_map = {}
            products = []
            
            for row in results:
                brand_id = row["brand_id"]
                
                # Collect unique brands
                if brand_id not in brand_map:
                    brand_map[brand_id] = {
                        "id": brand_id,
                        "name": row["brand_name"],
                        "description": row["brand_description"],
                        "img": row["brand_img"]
                    }
                
                # Add product with brand reference
                products.append({
                    "id": row["product_id"],
                    "name": row["name"],
                    "description": row["description"],
                    "price": row["price"],
                    "unit": row["unit"],
                    "type": row["type"],
                    "stock": row["stock"],
                    "img": row["img"],
                    "brand_id": brand_id,  # Changed from supermarket_id to brand_id for consistency
                    "relevance_score": row["relevance_score"]
                })
            
            return {
                "query": query,
                "total_results": len(products),
                "brands": list(brand_map.values()),
                "products": products,
                "filters_applied": {
                    "brand_id": brand_id,
                    "product_type": product_type,
                    "min_price": min_price,
                    "max_price": max_price
                }
            }

@router.get("/search/suggestions")
def get_search_suggestions(
    query: str = Query(..., min_length=1, description="Partial search query"),
    limit: int = Query(10, ge=1, le=50, description="Number of suggestions")
):
    """
    Get search suggestions for autocomplete functionality
    """
    with get_db_connection() as db:
        with db.cursor() as cursor:
            search_term = f"%{query.strip().lower()}%"
            
            # Get product name suggestions
            cursor.execute(
                """
                SELECT DISTINCT p.name as suggestion, 'product' as type
                FROM products p
                WHERE LOWER(p.name) LIKE %s
                UNION
                SELECT DISTINCT b.name as suggestion, 'brand' as type  
                FROM brands b
                WHERE LOWER(b.name) LIKE %s
                ORDER BY suggestion
                LIMIT %s
                """,
                (search_term, search_term, limit)
            )
            
            suggestions = cursor.fetchall()
            return {"suggestions": suggestions}

@router.get("/search/popular")
def get_popular_searches(limit: int = Query(10, ge=1, le=50)):
    """
    Get popular search terms (could be enhanced with analytics later)
    For now, returns popular product types and brand names
    """
    with get_db_connection() as db:
        with db.cursor() as cursor:
            cursor.execute(
                """
                SELECT type as term, COUNT(*) as frequency, 'product_type' as category
                FROM products 
                WHERE type IS NOT NULL 
                GROUP BY type
                UNION ALL
                SELECT name as term, 
                       (SELECT COUNT(*) FROM products WHERE brand_id = brands.id) as frequency,
                       'brand' as category
                FROM brands
                ORDER BY frequency DESC
                LIMIT %s
                """,
                (limit,)
            )
            
            popular_terms = cursor.fetchall()
            return {"popular_searches": popular_terms}