from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from typing import Optional
import pymysql
from datetime import datetime
from Models import BlockchainPurchase, LegacyPurchase
import traceback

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
# --- Helper functions ---
def wei_to_eth(wei_amount: str) -> float:
    """Convert Wei string to ETH float"""
    return float(wei_amount) / 1000000000000000000

def eth_to_wei(eth_amount: float) -> str:
    """Convert ETH float to Wei string"""
    return str(int(eth_amount * 1000000000000000000))

def get_store_name_from_address(address: str) -> str:
    """Get store name from brands table or generate from address"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SHOW COLUMNS FROM brands LIKE 'wallet_address'")
            if cursor.fetchone():
                cursor.execute(
                    "SELECT name FROM brands WHERE LOWER(wallet_address) = LOWER(%s) LIMIT 1",
                    (address,)
                )
                result = cursor.fetchone()
                if result:
                    return result['name']
        
        # Fallback
        return f"Store {address[:6]}...{address[-4:]}"
    except:
        return f"Store {address[:6]}...{address[-4:]}"
    finally:
        db.close()

# --- POST /api/purchases (New blockchain-aligned endpoint) ---
@router.post("/purchases/blockchain")
def record_blockchain_purchase(purchase: BlockchainPurchase):
    """Record a purchase using blockchain transaction receipt data"""
    print(f"📥 Recording blockchain purchase: {purchase.tx_hash}")
    
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Check if this transaction already exists
            cursor.execute("SELECT id FROM blockchain_purchases WHERE tx_hash = %s", (purchase.tx_hash,))
            if cursor.fetchone():
                return {"message": "Transaction already recorded", "tx_hash": purchase.tx_hash}
            
            # Insert blockchain purchase
            cursor.execute(
                """INSERT INTO blockchain_purchases 
                (tx_hash, block_number, block_hash, contract_address, gas_used, gas_price,
                 buyer_address, seller_address, blockchain_product_id, product_name,
                 product_price_eth, product_price_wei, total_paid_eth, total_paid_wei,
                 shipping_fee_eth, shipping_fee_wei, quantity, transaction_timestamp,
                 customer_name, customer_phone, shipping_address, db_product_id, is_verified)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)""",
                (
                    purchase.tx_hash,
                    purchase.block_number,
                    purchase.block_hash,
                    purchase.contract_address,
                    purchase.gas_used,
                    purchase.gas_price,
                    purchase.buyer_address.lower(),
                    purchase.seller_address.lower(),
                    purchase.blockchain_product_id,
                    purchase.product_name,
                    purchase.product_price_eth,
                    eth_to_wei(purchase.product_price_eth),
                    purchase.total_paid_eth,
                    eth_to_wei(purchase.total_paid_eth),
                    purchase.shipping_fee_eth,
                    eth_to_wei(purchase.shipping_fee_eth) if purchase.shipping_fee_eth else None,
                    purchase.quantity,
                    datetime.now(),  # transaction_timestamp
                    purchase.customer_name,
                    purchase.customer_phone,
                    purchase.shipping_address,
                    purchase.db_product_id,
                    True  # is_verified (since it comes from actual blockchain)
                )
            )
        
        db.commit()
        
        return {
            "message": f"Blockchain purchase recorded successfully",
            "tx_hash": purchase.tx_hash,
            "product_name": purchase.product_name,
            "total_paid_eth": purchase.total_paid_eth
        }
        
    except Exception as e:
        print(f"❌ Error: {e}")
        print(f"❌ Traceback: {traceback.format_exc()}")
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to record blockchain purchase: {str(e)}")
    finally:
        db.close()

# --- POST /api/purchases (Legacy endpoint for backwards compatibility) ---
@router.post("/purchases")
def record_legacy_purchase(purchase: LegacyPurchase):
    """Legacy endpoint - converts to blockchain format"""
    print(f"📥 Recording legacy purchase, converting to blockchain format")
    
    # Convert legacy format to blockchain format
    blockchain_purchase = BlockchainPurchase(
        tx_hash=purchase.tx_hash,
        block_number=1,  # Default block number
        contract_address="0x5FbDB2315678afecb367f032d93F642f64180aa3",
        buyer_address=purchase.from_address,
        seller_address=purchase.to_address,
        blockchain_product_id=purchase.product_id,
        product_name=f"Product {purchase.product_id}",  # Will be updated if products table exists
        product_price_eth=purchase.eth_paid,
        total_paid_eth=purchase.eth_paid,
        customer_name=purchase.full_name,
        customer_phone=purchase.phone,
        shipping_address=purchase.address,
        db_product_id=purchase.product_id
    )
    
    # Try to get real product name
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT name FROM products WHERE id = %s", (purchase.product_id,))
            result = cursor.fetchone()
            if result:
                blockchain_purchase.product_name = result['name']
    except:
        pass
    finally:
        db.close()
    
    return record_blockchain_purchase(blockchain_purchase)

# --- GET /api/purchases ---
@router.get("/purchases")
def get_purchases(wallet_address: Optional[str] = Query(None, alias="wallet_address")):
    """Get purchases from blockchain_purchases table"""
    print(f"📥 GET /api/purchases - wallet_address: {wallet_address}")
    
    db = get_db()
    try:
        with db.cursor() as cursor:
            # Check if blockchain_purchases table exists
            cursor.execute("SHOW TABLES LIKE 'blockchain_purchases'")
            if not cursor.fetchone():
                return {
                    "purchases": [],
                    "count": 0,
                    "wallet_address": wallet_address,
                    "message": "blockchain_purchases table not found. Please create it first."
                }
            
            print("📊 Using blockchain_purchases table")
            
            if wallet_address:
                cursor.execute(
                    """SELECT 
                        bp.*,
                        pr.name as db_product_name,
                        pr.price as db_product_price,
                        pr.type as product_type,
                        pr.img as product_image,
                        b.name as brand_name
                    FROM blockchain_purchases bp
                    LEFT JOIN products pr ON bp.db_product_id = pr.id
                    LEFT JOIN brands b ON bp.db_brand_id = b.id
                    WHERE LOWER(bp.buyer_address) = LOWER(%s) OR LOWER(bp.seller_address) = LOWER(%s)
                    ORDER BY bp.transaction_timestamp DESC""",
                    (wallet_address, wallet_address)
                )
            else:
                cursor.execute(
                    """SELECT 
                        bp.*,
                        pr.name as db_product_name,
                        pr.price as db_product_price,
                        pr.type as product_type,
                        pr.img as product_image,
                        b.name as brand_name
                    FROM blockchain_purchases bp
                    LEFT JOIN products pr ON bp.db_product_id = pr.id
                    LEFT JOIN brands b ON bp.db_brand_id = b.id
                    ORDER BY bp.transaction_timestamp DESC"""
                )
            
            purchases = cursor.fetchall()
            
            # Process blockchain purchases
            for purchase in purchases:
                if purchase['transaction_timestamp']:
                    purchase['timestamp'] = purchase['transaction_timestamp'].isoformat()
                    purchase['created_at'] = purchase['timestamp']
                
                # Use blockchain product name, fallback to DB name
                purchase['product_name'] = purchase['product_name'] or purchase.get('db_product_name') or f"Product {purchase['blockchain_product_id']}"
                
                # Add legacy field mappings for frontend compatibility
                purchase['product_id'] = purchase['blockchain_product_id']
                purchase['eth_paid'] = purchase['total_paid_eth']
                purchase['full_name'] = purchase['customer_name']
                purchase['phone'] = purchase['customer_phone']
                purchase['address'] = purchase['shipping_address']
                purchase['from_address'] = purchase['buyer_address']
                purchase['to_address'] = purchase['seller_address']
                purchase['store_name'] = get_store_name_from_address(purchase['seller_address'])
            
            print(f"✅ Found {len(purchases)} blockchain purchases")
            
            return {
                "purchases": purchases,
                "count": len(purchases),
                "wallet_address": wallet_address,
                "source": "blockchain_purchases"
            }
            
    except Exception as e:
        print(f"❌ Error: {e}")
        print(f"❌ Traceback: {traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    finally:
        db.close()

# --- Debug endpoint ---
@router.get("/purchases/debug")
def debug_purchases():
    """Debug both table structures"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            result = {}
            
            # Check tables
            cursor.execute("SHOW TABLES")
            tables = [table[f'Tables_in_cropchain'] for table in cursor.fetchall()]
            result['tables'] = tables
            
            # Check blockchain_purchases
            if 'blockchain_purchases' in tables:
                cursor.execute("SELECT COUNT(*) as count FROM blockchain_purchases")
                result['blockchain_purchases_count'] = cursor.fetchone()['count']
                
                cursor.execute("SELECT * FROM blockchain_purchases LIMIT 1")
                result['blockchain_purchases_sample'] = cursor.fetchone()
            
            # Check legacy purchases
            if 'purchases' in tables:
                cursor.execute("SELECT COUNT(*) as count FROM purchases")
                result['legacy_purchases_count'] = cursor.fetchone()['count']
                
                cursor.execute("SELECT * FROM purchases LIMIT 1")
                result['legacy_purchases_sample'] = cursor.fetchone()
            
            return result
            
    except Exception as e:
        return {"error": str(e), "traceback": traceback.format_exc()}
    finally:
        db.close()