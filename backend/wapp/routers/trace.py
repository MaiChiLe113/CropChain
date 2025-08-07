# routers/trace.py - Simple blockchain-first version
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from decimal import Decimal
import pymysql
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["traceability"])

# Database connection for market uploads only
def get_db_connection():
    try:
        connection = pymysql.connect(
            host='localhost',
            database='cropchain',
            user='root',
            password='',
            cursorclass=pymysql.cursors.DictCursor
        )
        return connection
    except Exception as e:
        logger.error(f"Database connection failed: {e}")
        raise HTTPException(status_code=500, detail="Database connection failed")

# Pydantic models
class TraceStepCreate(BaseModel):
    product_id: int
    stage: str
    location: Optional[str] = None
    timestamp: datetime
    description: Optional[str] = None
    organization: Optional[str] = None

class ProductCreate(BaseModel):
    name: str
    type: str
    description: Optional[str] = None
    price: Optional[Decimal] = None
    origin: Optional[str] = None

# ==================== BLOCKCHAIN-FIRST ROUTES ====================

@router.get("/trace/{product_id}")
async def get_trace_steps(product_id: int):
    """Get trace steps - now from blockchain"""
    return {
        "message": "Trace data is stored on blockchain",
        "instruction": "Use getAllTraceSteps() from smart contract",
        "product_id": product_id
    }

@router.post("/trace")
async def add_trace_step(trace_data: TraceStepCreate):
    """Add trace step - now to blockchain"""
    
    is_market_stage = trace_data.stage.lower() == 'market'
    
    return {
        "message": "Use smart contract to add trace data",
        "blockchain_data": {
            "productId": trace_data.product_id,
            "location": trace_data.location,
            "status": trace_data.stage,
            "timestamp": int(trace_data.timestamp.timestamp())
        },
        "is_market_stage": is_market_stage,
        "next_step": "Call upload-to-market if market stage" if is_market_stage else None
    }

# ==================== MARKET UPLOAD ====================

@router.post("/upload-to-market/{product_id}")
async def upload_to_market(product_id: int, market_data: Optional[ProductCreate] = None):
    """Upload product to market when blockchain reaches Market stage"""
    
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Check if already exists
        cursor.execute("SELECT id FROM products WHERE id = %s OR trace_id = %s", (product_id, product_id))
        if cursor.fetchone():
            return {"success": False, "message": "Product already in market"}

        # Use provided data or defaults
        name = market_data.name if market_data else f"Product #{product_id}"
        type_name = market_data.type if market_data else "Fresh Produce"
        price = market_data.price if market_data else Decimal("9.99")
        origin = market_data.origin if market_data else "Farm"

        # Insert to products table
        insert_query = """
        INSERT INTO products (name, type, price, origin, availability, quality_score, 
                            supply_chain_verified, market_entry_date, trace_id, created_at)
        VALUES (%s, %s, %s, %s, 'In Stock', 100, TRUE, NOW(), %s, NOW())
        """
        
        cursor.execute(insert_query, (name, type_name, price, origin, product_id))
        product_id_db = cursor.lastrowid
        connection.commit()

        return {
            "success": True,
            "message": "Product uploaded to market",
            "product_id": product_id_db,
            "blockchain_verified": True
        }

    except Exception as e:
        logger.error(f"Market upload failed: {e}")
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Market upload failed: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

# ==================== ANALYTICS ====================

@router.get("/analytics/supply-chain/{product_id}")
async def get_supply_chain_analytics(product_id: int):
    """Analytics now require blockchain data"""
    return {
        "product_id": product_id,
        "message": "Use blockchain data for analytics",
        "instruction": "Call getAllTraceSteps() and calculate metrics in frontend"
    }