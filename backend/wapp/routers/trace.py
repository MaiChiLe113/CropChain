from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timedelta
from decimal import Decimal
import pymysql
from pymysql import Error
import logging
import json

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["traceability"])

# Database connection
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
    except Error as e:
        logger.error(f"Error connecting to MySQL: {e}")
        raise HTTPException(status_code=500, detail="Database connection failed")

# Pydantic models
class TraceStepCreate(BaseModel):
    product_id: int
    stage: str
    location: Optional[str] = None
    timestamp: datetime
    description: Optional[str] = None
    organization: Optional[str] = None
    status: Optional[str] = None

class BlockchainSyncData(BaseModel):
    product_id: int
    stage: str
    location: str
    timestamp: datetime
    description: Optional[str] = None
    blockchain_hash: str
    block_number: int
    is_blockchain_synced: bool = True

class TraceStepResponse(BaseModel):
    id: int
    product_id: int
    stage: str
    location: Optional[str] = None
    timestamp: datetime
    description: Optional[str] = None
    organization: Optional[str] = None
    quality_metrics: Optional[Dict[str, Any]] = None
    blockchain_hash: Optional[str] = None
    block_number: Optional[int] = None
    is_blockchain_synced: bool = False
    is_market_milestone: bool = False
    created_at: datetime

class ProductCreate(BaseModel):
    name: str
    type: str
    description: Optional[str] = None
    price: Optional[Decimal] = None
    origin: Optional[str] = None
    certifications: Optional[str] = None
    weight: Optional[Decimal] = 1.0
    unit: Optional[str] = "kg"
    image_url: Optional[str] = None

# ==================== DATABASE READ ROUTES ====================

@router.get("/trace/{product_id}")
async def get_trace_steps(product_id: int):
    """Fast database read for trace steps - optimized for frontend performance"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        query = """
        SELECT
            t.*,
            s.stage_order,
            s.is_market_stage
        FROM traceability_events t
        LEFT JOIN supply_chain_stages s ON t.stage = s.stage_name
        WHERE t.product_id = %s
        ORDER BY t.timestamp ASC, s.stage_order ASC
        """

        cursor.execute(query, (product_id,))
        trace_steps = cursor.fetchall()

        # Process the data
        processed_steps = []
        for step in trace_steps:
            # Parse quality metrics
            if step['quality_metrics']:
                try:
                    step['quality_metrics'] = json.loads(step['quality_metrics'])
                except:
                    step['quality_metrics'] = {}
            else:
                step['quality_metrics'] = {}
            
            # Add blockchain verification status
            step['is_blockchain_synced'] = bool(step.get('blockchain_hash'))
            
            processed_steps.append(step)

        return {
            "success": True,
            "data_source": "database",
            "trace_steps": processed_steps,
            "total_steps": len(processed_steps),
            "blockchain_verified": sum(1 for step in processed_steps if step.get('blockchain_hash')),
            "message": "Data loaded from database for optimal performance"
        }

    except pymysql.Error as e:
        logger.error(f"Error fetching trace steps: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch trace steps")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

# ==================== BLOCKCHAIN SYNC ROUTES ====================

@router.post("/trace/sync-from-blockchain")
async def sync_trace_from_blockchain(sync_data: BlockchainSyncData):
    """Sync blockchain trace data to database - called automatically after blockchain write"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Check if this blockchain transaction is already synced
        check_query = "SELECT id FROM traceability_events WHERE blockchain_hash = %s"
        cursor.execute(check_query, (sync_data.blockchain_hash,))
        existing = cursor.fetchone()

        if existing:
            return {
                "success": True,
                "message": "Trace data already synced",
                "trace_id": existing['id']
            }

        # Check if stage is valid and get stage info
        stage_query = "SELECT * FROM supply_chain_stages WHERE stage_name = %s"
        cursor.execute(stage_query, (sync_data.stage,))
        stage_info = cursor.fetchone()
        is_market_stage = stage_info['is_market_stage'] if stage_info else False

        # Insert synced trace step
        insert_query = """
        INSERT INTO traceability_events
        (product_id, stage, location, timestamp, description, 
         blockchain_hash, block_number, is_blockchain_synced, is_market_milestone, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
        """

        cursor.execute(insert_query, (
            sync_data.product_id,
            sync_data.stage,
            sync_data.location,
            sync_data.timestamp,
            sync_data.description,
            sync_data.blockchain_hash,
            sync_data.block_number,
            sync_data.is_blockchain_synced,
            is_market_stage
        ))

        trace_id = cursor.lastrowid
        connection.commit()

        logger.info(f" Synced blockchain trace data to database: {sync_data.blockchain_hash}")

        # If this is a market stage, trigger product upload
        market_upload_result = None
        if is_market_stage:
            market_upload_result = await upload_product_to_market(sync_data.product_id, connection)

        return {
            "success": True,
            "message": "Blockchain data successfully synced to database",
            "trace_id": trace_id,
            "blockchain_hash": sync_data.blockchain_hash,
            "is_market_stage": is_market_stage,
            "market_upload": market_upload_result
        }

    except pymysql.Error as e:
        logger.error(f"Error syncing blockchain data: {e}")
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to sync blockchain data: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

@router.post("/trace")
async def add_trace_step_legacy(trace_data: TraceStepCreate):
    """Legacy endpoint - now redirects to blockchain"""
    
    is_market_stage = trace_data.stage.lower() == 'market'
    
    return {
        "success": False,
        "message": "Please use blockchain to add trace data",
        "instruction": "Use UpdateStatus component with MetaMask",
        "blockchain_data": {
            "productId": trace_data.product_id,
            "location": trace_data.location,
            "status": trace_data.stage,
            "timestamp": int(trace_data.timestamp.timestamp())
        },
        "is_market_stage": is_market_stage,
        "redirect_to": "UpdateStatus component"
    }

# ==================== ANALYTICS (DATABASE-BASED) ====================

@router.get("/analytics/supply-chain/{product_id}")
async def get_supply_chain_analytics(product_id: int):
    """Get supply chain analytics from database (fast)"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Main analytics query
        query = """
        SELECT
            COUNT(*) as total_steps,
            MIN(timestamp) as start_date,
            MAX(timestamp) as end_date,
            DATEDIFF(MAX(timestamp), MIN(timestamp)) as total_days,
            GROUP_CONCAT(DISTINCT location ORDER BY timestamp SEPARATOR ' → ') as journey_path,
            GROUP_CONCAT(DISTINCT organization ORDER BY timestamp SEPARATOR ', ') as organizations_involved,
            SUM(CASE WHEN blockchain_hash IS NOT NULL THEN 1 ELSE 0 END) as blockchain_verified_steps
        FROM traceability_events
        WHERE product_id = %s
        """

        cursor.execute(query, (product_id,))
        analytics = cursor.fetchone()

        if not analytics or analytics['total_steps'] == 0:
            return {
                "product_id": product_id,
                "total_steps": 0,
                "message": "No trace data found for this product"
            }

        # Calculate average step duration
        avg_step_duration_hours = None
        if analytics['total_steps'] > 1 and analytics['total_days'] is not None:
            total_hours = analytics['total_days'] * 24
            step_intervals = analytics['total_steps'] - 1
            avg_step_duration_hours = round(total_hours / step_intervals, 2) if step_intervals > 0 else None

        # Calculate blockchain verification percentage
        blockchain_percentage = round((analytics['blockchain_verified_steps'] / analytics['total_steps']) * 100, 1)

        return {
            "product_id": product_id,
            "total_steps": analytics['total_steps'],
            "start_date": analytics['start_date'],
            "end_date": analytics['end_date'],
            "total_days": analytics['total_days'],
            "avg_step_duration_hours": avg_step_duration_hours,
            "journey_path": analytics['journey_path'],
            "organizations_involved": analytics['organizations_involved'],
            "blockchain_verified_steps": analytics['blockchain_verified_steps'],
            "blockchain_verification_percentage": blockchain_percentage,
            "data_source": "database",
            "analytics_generated_at": datetime.now().isoformat()
        }

    except pymysql.Error as e:
        logger.error(f"Error fetching analytics: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch analytics: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

# ==================== MARKET UPLOAD ====================

async def upload_product_to_market(product_id: int, connection=None):
    """Upload product to market when reaching market milestone"""
    should_close_connection = False
    if connection is None:
        connection = get_db_connection()
        should_close_connection = True

    try:
        cursor = connection.cursor()

        # Check if product already exists
        check_query = "SELECT id FROM products WHERE id = %s OR trace_id = %s"
        cursor.execute(check_query, (product_id, product_id))
        existing_product = cursor.fetchone()

        if existing_product:
            return {
                "success": False,
                "message": "Product already exists in market",
                "product_id": existing_product['id']
            }

        # Fetch trace data for product details
        trace_query = """
        SELECT * FROM traceability_events 
        WHERE product_id = %s 
        ORDER BY timestamp ASC
        """
        cursor.execute(trace_query, (product_id,))
        traces = cursor.fetchall()

        if not traces:
            return {
                "success": False,
                "message": "No trace data found for product"
            }

        # Calculate product details from trace data
        origin = traces[0]['location']
        harvest_date = traces[0]['timestamp'].date()
        
        # Extract certifications from trace descriptions
        certifications = set()
        for trace in traces:
            description = (trace.get('description') or '').lower()
            if 'organic' in description:
                certifications.add('Organic')
            if 'sustainable' in description:
                certifications.add('Sustainable')
            if any(trace.get('blockchain_hash')):
                certifications.add('Blockchain Verified')

        # Calculate quality score based on trace completeness and blockchain verification
        blockchain_verified_count = sum(1 for trace in traces if trace.get('blockchain_hash'))
        quality_score = min(
            (len(traces) * 15) + (blockchain_verified_count * 10), 100
        )

        # Insert product
        insert_query = """
        INSERT INTO products
        (name, type, description, price, origin, certifications, availability,
         quality_score, supply_chain_verified, market_entry_date, trace_id,
         harvest_date, weight, unit, expiry_date, category, image_url,
         storage_requirements, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
        """

        product_name = f"Premium Product #{product_id} from {origin}"
        product_type = "Fresh Produce"
        description = f"Blockchain-verified product with {len(traces)}-step supply chain tracking"
        price = Decimal("9.99")
        expiry_date = harvest_date + timedelta(days=14)

        cursor.execute(insert_query, (
            product_name, product_type, description, price, origin,
            ', '.join(certifications) if certifications else 'Standard',
            "In Stock", quality_score, True, datetime.now(), product_id,
            harvest_date, 1.0, "kg", expiry_date, "Fresh Produce",
            "/images/default-product.jpg", "Cool, dry place"
        ))

        market_product_id = cursor.lastrowid
        connection.commit()

        return {
            "success": True,
            "message": "Product successfully uploaded to market",
            "product_id": market_product_id,
            "quality_score": quality_score,
            "certifications": list(certifications)
        }

    except pymysql.Error as e:
        logger.error(f"Error in upload_product_to_market: {e}")
        connection.rollback()
        return {
            "success": False,
            "message": f"Failed to upload product to market: {str(e)}"
        }
    finally:
        if should_close_connection and connection.open:
            cursor.close()
            connection.close()

@router.post("/upload-to-market/{product_id}")
async def upload_to_market_endpoint(product_id: int, market_data: Optional[ProductCreate] = None):
    """Upload product to market endpoint"""
    return await upload_product_to_market(product_id)

# ==================== SYSTEM STATUS ====================

@router.get("/system/status")
async def get_system_status():
    """Get system status and statistics"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()
        
        # Count statistics
        cursor.execute("SELECT COUNT(*) as count FROM traceability_events")
        total_traces = cursor.fetchone()['count']
        
        cursor.execute("SELECT COUNT(*) as count FROM traceability_events WHERE blockchain_hash IS NOT NULL")
        blockchain_traces = cursor.fetchone()['count']
        
        cursor.execute("SELECT COUNT(DISTINCT product_id) as count FROM traceability_events")
        tracked_products = cursor.fetchone()['count']
        
        cursor.execute("SELECT COUNT(*) as count FROM products")
        market_products = cursor.fetchone()['count']
        
        blockchain_percentage = round((blockchain_traces / total_traces * 100), 1) if total_traces > 0 else 0
        
        return {
            "system_mode": "Blockchain Write + Database Read",
            "total_trace_records": total_traces,
            "blockchain_verified_records": blockchain_traces,
            "blockchain_verification_rate": f"{blockchain_percentage}%",
            "products_tracked": tracked_products,
            "products_in_market": market_products,
            "database_status": "connected",
            "last_updated": datetime.now().isoformat(),
            "performance_optimized": True
        }
        
    except pymysql.Error as e:
        logger.error(f"Error getting system status: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get system status: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()
            
@router.post("/trace/add")
async def add_trace_step_database(trace_data: TraceStepCreate):
    """Add trace step directly to database (for regular updates)"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Check if product exists
        check_query = "SELECT id FROM products WHERE id = %s"
        cursor.execute(check_query, (trace_data.product_id,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="Product not found")

        # Check if stage is valid and get stage info
        stage_query = "SELECT * FROM supply_chain_stages WHERE stage_name = %s"
        cursor.execute(stage_query, (trace_data.stage,))
        stage_info = cursor.fetchone()
        is_market_stage = stage_info['is_market_stage'] if stage_info else False

        # Insert trace step into database
        insert_query = """
        INSERT INTO traceability_events
        (product_id, stage, location, timestamp, description, organization, 
         status, is_market_milestone, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, NOW())
        """

        cursor.execute(insert_query, (
            trace_data.product_id,
            trace_data.stage,
            trace_data.location,
            trace_data.timestamp,
            trace_data.description,
            trace_data.organization,
            trace_data.status or trace_data.stage,
            is_market_stage
        ))

        trace_id = cursor.lastrowid
        connection.commit()

        logger.info(f"Added trace step to database: Product {trace_data.product_id}, Stage {trace_data.stage}")

        # If this is a market stage, trigger product upload
        market_upload_result = None
        if is_market_stage:
            market_upload_result = await upload_product_to_market(trace_data.product_id, connection)

        return {
            "success": True,
            "message": "Trace step added successfully to database",
            "trace_id": trace_id,
            "is_market_stage": is_market_stage,
            "market_upload": market_upload_result,
            "data_source": "database"
        }

    except pymysql.Error as e:
        logger.error(f"Error adding trace step: {e}")
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to add trace step: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()