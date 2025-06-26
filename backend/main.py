from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector

app = FastAPI()

# Enable CORS so frontend can call the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, use specific origin later
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/products")
def get_products():
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="your_db_name"
    )
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()
    db.close()
    return products
