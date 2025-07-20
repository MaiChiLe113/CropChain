# routers/trace.py
from fastapi import APIRouter, HTTPException, Depends, File, UploadFile
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, date, timedelta
import json
import os
from decimal import Decimal
import pymysql
from pymysql import Error
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["traceability"])

# Database connection (adjusted for PyMySQL)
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

# Pydantic models (updated for NULL fields)
class TraceStepCreate(BaseModel):
    product_id: int
    stage: str
    location: Optional[str] = None
    timestamp: datetime
    description: Optional[str] = None
    organization: Optional[str] = None
    status: Optional[str] = None
    quality_metrics: Optional[Dict[str, Any]] = None

class TraceStepResponse(BaseModel):
    id: int
    product_id: int
    token_id: Optional[str] = None
    stage: str
    location: Optional[str] = None
    timestamp: datetime
    description: Optional[str] = None
    organization: Optional[str] = None
    quality_metrics: Optional[Dict[str, Any]] = None
    blockchain_hash: Optional[str] = None
    event_token_id: Optional[str] = None
    status: Optional[str] = None
    is_market_milestone: bool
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

class ProductMarketResponse(BaseModel):
    id: int
    name: str
    type: str
    price: Decimal
    origin: str
    quality_score: int
    market_entry_date: datetime
    trace_id: int
    supply_chain_verified: bool

class SupplyChainAnalytics(BaseModel):
    total_steps: int
    start_date: Optional[datetime]
    end_date: Optional[datetime]
    total_days: Optional[int]
    avg_step_duration_hours: Optional[float]
    journey_path: Optional[str]
    organizations_involved: Optional[str]

# ==================== TEST ROUTE ====================

@router.get("/test-db")
async def test_database():
    """Test database connection"""
    try:
        connection = pymysql.connect(
            host='localhost',
            port=3306,
            database='cropchain',
            user='root',
            password='',
            charset='utf8mb4'
        )
        connection.close()
        return {"status": "success", "message": "Database connected successfully"}
    except Exception as e:
        logger.error(f"Database connection test failed: {e}")
        raise HTTPException(status_code=500, detail=f"Database connection failed: {str(e)}")

# ==================== TRACE ROUTES ====================

@router.get("/trace/{product_id}", response_model=List[TraceStepResponse])
async def get_trace_steps(product_id: int):
    """Get all trace steps for a product"""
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
        for step in trace_steps:
            if step['quality_metrics']:
                try:
                    step['quality_metrics'] = json.loads(step['quality_metrics'])
                except:
                    step['quality_metrics'] = {}
            else:
                step['quality_metrics'] = {}

        return trace_steps

    except pymysql.Error as e:
        logger.error(f"Error fetching trace steps: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch trace steps")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

@router.post("/trace")
async def add_trace_step(trace_data: TraceStepCreate):
    """Add new trace step"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Check if stage is valid and get stage info
        stage_query = "SELECT * FROM supply_chain_stages WHERE stage_name = %s"
        cursor.execute(stage_query, (trace_data.stage,))
        stage_info = cursor.fetchone()

        is_market_stage = stage_info['is_market_stage'] if stage_info else False

        # Insert trace step
        insert_query = """
        INSERT INTO traceability_events
        (product_id, stage, location, timestamp, description, organization, status,
         quality_metrics, is_market_milestone, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
        """

        quality_metrics_json = json.dumps(trace_data.quality_metrics) if trace_data.quality_metrics else None
        description = trace_data.description or f"{trace_data.stage} at {trace_data.location}"

        cursor.execute(insert_query, (
            trace_data.product_id,
            trace_data.stage,
            trace_data.location,
            trace_data.timestamp,
            description,
            trace_data.organization,
            trace_data.status,
            quality_metrics_json,
            is_market_stage
        ))

        trace_id = cursor.lastrowid
        connection.commit()

        # If this is a market stage, trigger product upload
        market_upload_result = None
        if is_market_stage:
            market_upload_result = await upload_product_to_market(trace_data.product_id, connection)

        return {
            "message": "Trace step added successfully",
            "trace_id": trace_id,
            "is_market_stage": is_market_stage,
            "market_upload": market_upload_result
        }

    except pymysql.Error as e:
        logger.error(f"Error adding trace step: {e}")
        connection.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to add trace step: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

# ==================== ANALYTICS ROUTES ====================

@router.get("/analytics/supply-chain/{product_id}", response_model=SupplyChainAnalytics)
async def get_supply_chain_analytics(product_id: int):
    """Get supply chain analytics for a product"""
    connection = get_db_connection()
    try:
        cursor = connection.cursor()

        # Main analytics query - simplified to avoid window function issues
        query = """
        SELECT
            COUNT(*) as total_steps,
            MIN(timestamp) as start_date,
            MAX(timestamp) as end_date,
            DATEDIFF(MAX(timestamp), MIN(timestamp)) as total_days,
            GROUP_CONCAT(DISTINCT location ORDER BY timestamp SEPARATOR ' → ') as journey_path,
            GROUP_CONCAT(DISTINCT organization ORDER BY timestamp SEPARATOR ', ') as organizations_involved
        FROM traceability_events
        WHERE product_id = %s
        """

        cursor.execute(query, (product_id,))
        analytics = cursor.fetchone()

        if not analytics or analytics['total_steps'] == 0:
            return {
                "total_steps": 0,
                "start_date": None,
                "end_date": None,
                "total_days": None,
                "avg_step_duration_hours": None,
                "journey_path": None,
                "organizations_involved": None
            }

        # Calculate average step duration using a simpler approach
        avg_step_duration_hours = None
        if analytics['total_steps'] > 1 and analytics['total_days'] is not None:
            # Simple calculation: total time divided by number of step intervals
            total_hours = analytics['total_days'] * 24
            step_intervals = analytics['total_steps'] - 1  # n steps = n-1 intervals
            avg_step_duration_hours = round(total_hours / step_intervals, 2) if step_intervals > 0 else None

        # Prepare the response
        result = {
            "total_steps": analytics['total_steps'],
            "start_date": analytics['start_date'],
            "end_date": analytics['end_date'],
            "total_days": analytics['total_days'],
            "avg_step_duration_hours": avg_step_duration_hours,
            "journey_path": analytics['journey_path'],
            "organizations_involved": analytics['organizations_involved']
        }

        return result

    except pymysql.Error as e:
        logger.error(f"Error fetching analytics: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch analytics: {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error in analytics: {e}")
        raise HTTPException(status_code=500, detail=f"Analytics error: {str(e)}")
    finally:
        if connection.open:
            cursor.close()
            connection.close()

# ==================== HELPER FUNCTIONS ====================

async def upload_product_to_market(trace_id: int, connection=None, provided_data=None):
    """Upload product to market when reaching market milestone"""
    should_close_connection = False
    if connection is None:
        connection = get_db_connection()
        should_close_connection = True

    try:
        cursor = connection.cursor()

        # Check if product already exists
        check_query = "SELECT id FROM products WHERE trace_id = %s"
        cursor.execute(check_query, (trace_id,))
        existing_product = cursor.fetchone()

        if existing_product:
            return {
                "success": False,
                "message": "Product already exists in market",
                "product_id": existing_product['id']
            }

        # Fetch complete trace data
        trace_query = """
        SELECT
            t.*,
            s.stage_order
        FROM traceability_events t
        LEFT JOIN supply_chain_stages s ON t.stage = s.stage_name
        WHERE t.product_id = %s
        ORDER BY t.timestamp ASC
        """
        cursor.execute(trace_query, (trace_id,))
        traces = cursor.fetchall()

        if not traces:
            return {
                "success": False,
                "message": "No trace data found for product"
            }

        # Calculate product details
        origin = traces[0]['location']
        harvest_date = traces[0]['timestamp'].date()

        # Calculate supply chain metrics
        start_date = traces[0]['timestamp']
        end_date = traces[-1]['timestamp']
        total_days = (end_date - start_date).days

        # Extract certifications
        certifications = set()
        for trace in traces:
            description = (trace.get('description') or '').lower()
            if 'organic' in description:
                certifications.add('Organic')
            if 'sustainable' in description:
                certifications.add('Sustainable')
            if 'fresh' in description:
                certifications.add('Fresh')

        # Calculate quality score
        expected_stages = 5
        completed_stages = len(set(trace['stage'] for trace in traces))
        quality_score = min((completed_stages / expected_stages) * 100, 100)

        # Determine product details
        product_type = await determine_product_type_from_trace(trace_id, connection)
        base_price = calculate_advanced_price(product_type, traces, quality_score)

        # Prepare product data
        product_data = {
            "name": provided_data.get('name') if provided_data else f"Premium {product_type} from {origin}",
            "type": product_type,
            "description": provided_data.get('description') if provided_data else
                f"Fresh {product_type} with complete {completed_stages}-step supply chain verification. Journey time: {total_days} days from farm to market.",
            "price": provided_data.get('price') if provided_data else base_price,
            "origin": origin,
            "certifications": ', '.join(certifications) if certifications else 'Standard',
            "availability": "In Stock",
            "quality_score": round(quality_score),
            "supply_chain_verified": True,
            "market_entry_date": datetime.now(),
            "trace_id": trace_id,
            "harvest_date": harvest_date,
            "weight": provided_data.get('weight', 1.0) if provided_data else 1.0,
            "unit": provided_data.get('unit', 'kg') if provided_data else 'kg',
            "expiry_date": calculate_expiry_date(harvest_date, product_type),
            "category": await get_category_from_type(product_type, connection),
            "image_url": provided_data.get('image_url') if provided_data else '/images/default-product.jpg',
            "storage_requirements": await get_storage_requirements(product_type, connection)
        }

        # Insert into products table
        insert_query = """
        INSERT INTO products
        (name, type, description, price, origin, certifications, availability,
         quality_score, supply_chain_verified, market_entry_date, trace_id,
         harvest_date, weight, unit, expiry_date, category, image_url,
         storage_requirements, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
        """

        cursor.execute(insert_query, (
            product_data["name"], product_data["type"], product_data["description"],
            product_data["price"], product_data["origin"], product_data["certifications"],
            product_data["availability"], product_data["quality_score"],
            product_data["supply_chain_verified"], product_data["market_entry_date"],
            product_data["trace_id"], product_data["harvest_date"],
            product_data["weight"], product_data["unit"], product_data["expiry_date"],
            product_data["category"], product_data["image_url"],
            product_data["storage_requirements"]
        ))

        product_id = cursor.lastrowid
        connection.commit()

        return {
            "success": True,
            "message": "Product successfully uploaded to market",
            "product_id": product_id,
            "product_data": product_data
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

async def determine_product_type_from_trace(trace_id: int, connection):
    """Determine product type from trace descriptions"""
    try:
        cursor = connection.cursor()

        query = "SELECT description, location FROM traceability_events WHERE product_id = %s"
        cursor.execute(query, (trace_id,))
        traces = cursor.fetchall()

        combined = ' '.join([
            f"{trace.get('description', '')} {trace.get('location', '')}"
            for trace in traces
        ]).lower()

        if 'salad' in combined or 'lettuce' in combined:
            return 'Salad'
        elif 'pear' in combined:
            return 'Pears'
        elif 'tomato' in combined:
            return 'Tomatoes'
        elif 'carrot' in combined:
            return 'Carrots'
        elif 'fruit' in combined:
            return 'Fruits'
        elif 'vegetable' in combined:
            return 'Vegetables'
        elif 'meat' in combined:
            return 'Meat'
        elif 'dairy' in combined:
            return 'Dairy'
        else:
            return 'Fresh Produce'

    except Exception as e:
        logger.error(f"Error determining product type: {e}")
        return 'Fresh Produce'

def calculate_advanced_price(product_type: str, traces: list, quality_score: float) -> float:
    """Calculate product price based on type, trace complexity, and quality"""
    base_prices = {
        'Salad': 5.99, 'Pears': 8.99, 'Tomatoes': 6.99, 'Carrots': 4.99,
        'Vegetables': 4.99, 'Fruits': 7.99, 'Meat': 15.99, 'Dairy': 3.99,
        'Fresh Produce': 6.99
    }

    base_price = base_prices.get(product_type, 6.99)
    quality_multiplier = 1 + (quality_score / 100) * 0.5  # Up to 50% premium for quality
    traceability_premium = 1 + (len(traces) * 0.05)  # 5% per trace step

    return round(base_price * quality_multiplier * traceability_premium, 2)

def calculate_expiry_date(harvest_date: date, product_type: str) -> date:
    """Calculate expiry date based on product type"""
    shelf_life_days = {
        'Salad': 7, 'Vegetables': 10, 'Fruits': 14, 'Pears': 21,
        'Meat': 3, 'Dairy': 14, 'Fresh Produce': 10
    }

    days = shelf_life_days.get(product_type, 10)
    return harvest_date + timedelta(days=days)

async def get_category_from_type(product_type: str, connection) -> str:
    """Get category from product type"""
    try:
        cursor = connection.cursor()
        query = "SELECT name FROM product_categories WHERE name LIKE %s"
        cursor.execute(query, (f"%{product_type}%",))
        result = cursor.fetchone()
        return result['name'] if result else 'Fresh Produce'
    except:
        return 'Fresh Produce'

async def get_storage_requirements(product_type: str, connection) -> str:
    """Get storage requirements for product type"""
    try:
        cursor = connection.cursor()
        query = "SELECT storage_requirements FROM product_categories WHERE name LIKE %s"
        cursor.execute(query, (f"%{product_type}%",))
        result = cursor.fetchone()
        return result['storage_requirements'] if result else 'Cool dry place'
    except:
        return 'Cool dry place'