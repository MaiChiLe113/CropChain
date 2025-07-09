from fastapi import APIRouter, Query, HTTPException
import pymysql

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

@router.get("/search")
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
            WHERE LOWER(p.name) LIKE %s OR LOWER (p.description) LIKE %s
               """
         
         like_query = f"%{query.lower()}%"
         cursor.execute(sql, (like_query, like_query))
         results = cursor.fetchall()

         # format result with nested brand in4
         formatted = []
         for row in results:
            formatted.append({
               "product_id": row ["product_id"],
               "name": row["name"],
               "description": row["description"],
               "price": row["price"],
               "unit": row["unit"],
               "type": row["type"],
               "stock": row["stock"],
               "img": row["img"],
               "brand": {
                  "id": row["brand_id"],
                  "name": row["brand_name"],
                  "description": row["brand_description"],
                  "img": row["brand_img"],
               }
            })
            return formatted
   finally:
      db.close()