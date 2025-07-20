from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional, Optional, Dict, Any
# --- Product Model ---
class Product(BaseModel):
    id: Optional[int] = None
    name: str
    description: Optional[str] = None
    price: float
    unit: Optional[str] = None
    type: Optional[str] = None
    stock: int = 0
    img: Optional[str] = None
    supermarket_id: Optional[int] = None
    stockStatus: Optional[str] = None
    isAvailable: Optional[bool] = None

# --- Brand Model ---
class Brand(BaseModel):
    id: int
    name: str
    description: str | None = None
    img: str

# --- Seach result model ---
class SearchResults(BaseModel):
    brands: List[Brand]
    products: List[Product]


# --- Pydantic model that matches smart contract transaction receipt ---
class BlockchainPurchase(BaseModel):
    # Smart contract transaction data
    tx_hash: str
    block_number: int
    block_hash: Optional[str] = None
    contract_address: str
    gas_used: Optional[int] = None
    gas_price: Optional[int] = None
    
    # Participant addresses
    buyer_address: str
    seller_address: str
    
    # Product information from blockchain
    blockchain_product_id: int
    product_name: str
    product_price_eth: float
    total_paid_eth: float
    shipping_fee_eth: Optional[float] = 0.002
    quantity: Optional[int] = 1
    
    # Customer information (optional)
    customer_name: Optional[str] = None
    customer_phone: Optional[str] = None
    shipping_address: Optional[str] = None
    
    # Database mapping (optional)
    db_product_id: Optional[int] = None

# --- Legacy model for backwards compatibility ---
class LegacyPurchase(BaseModel):
    product_id: int
    eth_paid: float
    tx_hash: str
    full_name: str
    phone: str
    address: str
    from_address: str
    to_address: str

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