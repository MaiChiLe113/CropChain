from pydantic import BaseModel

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
