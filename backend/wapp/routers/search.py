from fastapi import APIRouter, Query, HTTPException
import pymysql
from wapp.Models import SearchResults

router = APIRouter()

# mysql connection

def get_db():
   return pymysql.connect(
      host="localhost",
      user="root",
      password="",
      database="cropchain",
      cursorclass=pymysql.cursors.DictCursor,
   )

#   GET queries
# /api/search?query=...

@router.get("/search", response_model=SearchResults)
def search_products(query: str = Query(..., min_length=1)):
   db=get_db()
   try:
      with db.cursor() as cursor:
         sql = """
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
               b.img AS brand_img
            FROM products p
            JOIN brands b ON p.supermarket_id = b.id
            WHERE LOWER(p.name) LIKE %s OR 
                  LOWER (p.description) LIKE %s OR
                  LOWER (b.name) LIKE %s OR
                  LOWER (b.description LIKE %s)
               """
         
         like_query = f"%{query.lower()}%"
         cursor.execute(sql, (like_query, like_query, like_query, like_query))
         results = cursor.fetchall()
         
         if not results:
            raise HTTPException(status_code=404, detail="No result found")

         brand_map = {}
         products =[]
         for row in results:
            brand_id = row["brand_id"]
            if brand_id not in brand_map:
               brand_map[brand_id] = {
                  "id": brand_id,
                  "name": row["brand_name"],
                  "description": row["brand_description"],
                  "img": row["brand_img"]
               }
            products.append({
               "id": row["product_id"],
               "name": row["name"],
               "description": row["description"],
               "price": row["price"],
               "unit": row["unit"],
               "type": row["type"],
               "stock": row["stock"],
               "img": row["img"],
               "supermarket_id": brand_id
            })
         
         return {
            "brands": list(brand_map.values()),
            "products": products
         }
   finally:
      db.close()