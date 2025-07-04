from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import pymysql

router = APIRouter()

# MySQL connection
def get_db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",
        database="cropchain",
        cursorclass=pymysql.cursors.DictCursor,
    )

class Purchase(BaseModel):
    product_id: int
    eth_paid: float
    tx_hash: str
    full_name: str
    phone: str
    address: str

@router.post("/purchases")
def record_purchase(purchase: Purchase):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "INSERT INTO purchases (product_id, eth_paid, tx_hash, full_name, phone, address) VALUES (%s, %s, %s, %s, %s, %s)",
                (
                    purchase.product_id,
                    purchase.eth_paid,
                    purchase.tx_hash,
                    purchase.full_name,
                    purchase.phone,
                    purchase.address,
                ),
            )
            db.commit()
        return {"message": "Purchase recorded", "tx_hash": purchase.tx_hash}
    finally:
        db.close()

@router.get("/purchases")
def get_purchases():
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM purchases ORDER BY timestamp DESC")
            return cursor.fetchall()
    finally:
        db.close()
