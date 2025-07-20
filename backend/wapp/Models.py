from pydantic import BaseModel
from typing import List, Optional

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

