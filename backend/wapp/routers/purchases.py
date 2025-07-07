from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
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

# --- Store mapping ---
STORE_MAP = {
    "0x1111111111111111111111111111111111111111": "WinEco",
    "0x2222222222222222222222222222222222222222": "Bác Tôm",
    "0x3333333333333333333333333333333333333333": "GreenMart",
    "0x4444444444444444444444444444444444444444": "OrganicHub"
}

# --- Pydantic model ---
class Purchase(BaseModel):
    product_id: int
    eth_paid: float
    tx_hash: str
    full_name: str
    phone: str
    address: str
    from_address: str
    to_address: str

# --- POST /api/purchases ---
@router.post("/purchases")
def record_purchase(purchase: Purchase):
    store_name = STORE_MAP.get(purchase.to_address.lower(), "Unknown")

    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """INSERT INTO purchases 
                (product_id, eth_paid, tx_hash, full_name, phone, address, from_address, to_address, store_name)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)""",
                (
                    purchase.product_id,
                    purchase.eth_paid,
                    purchase.tx_hash,
                    purchase.full_name,
                    purchase.phone,
                    purchase.address,
                    purchase.from_address.lower(),
                    purchase.to_address.lower(),
                    store_name,
                ),
            )
            db.commit()
        return {"message": f"Purchase recorded for {store_name}", "tx_hash": purchase.tx_hash}
    finally:
        db.close()

# --- GET /api/purchases?address=0xabc ---
@router.get("/purchases")
def get_purchases(address: str = Query(None)):
    db = get_db()
    try:
        with db.cursor() as cursor:
            if address:
                cursor.execute(
                    "SELECT id, store_name AS name, eth_paid AS amount, tx_hash, timestamp AS date FROM purchases WHERE from_address = %s ORDER BY timestamp DESC",
                    (address.lower(),)
                )
            else:
                cursor.execute(
                    "SELECT id, store_name AS name, eth_paid AS amount, tx_hash, timestamp AS date FROM purchases ORDER BY timestamp DESC"
                )
            return cursor.fetchall()
    finally:
        db.close()
