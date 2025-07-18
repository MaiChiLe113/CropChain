from pydantic import BaseModel
from typing import List

# --- Product Model ---
class Product(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float
    unit: str
    type: str
    stock: int
    img: str
    supermarket_id: int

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

