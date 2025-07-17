from pydantic import BaseModel
from fastapi import APIRouter, Form, HTTPException, Body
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

# --- Brand Model ---
class Brand(BaseModel):
    name: str
    description: str | None = None
    img: str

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
@router.get("/brands")
def get_brands():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM brands")
            return cursor.fetchall()
    finally:
        db.close()

# --- Get brands/{brand.name)} ---
@router.get("/brands/{brand_name}")
def get_brand_by_name(brand_name: str):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM brands WHERE name = %s", (brand_name))
            result = cursor.fetchone()
            if result: 
                return result
            else:
                raise HTTPException(status_code=404, detail="brand not found :(")
    finally:
        db.close()