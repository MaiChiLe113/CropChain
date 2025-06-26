
from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pymysql

app = FastAPI()

# Allow frontend access (adjust in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",  # XAMPP default
        database="cropchaindata",
        cursorclass=pymysql.cursors.DictCursor
    )

@app.post("/signup")
def signup(
    email: str = Form(...),
    password: str = Form(...),
    role: str = Form(...),
    name: str = Form(None),
    age: int = Form(None),
    phone: str = Form(None),
    office: str = Form(None),
):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
            if cursor.fetchone():
                raise HTTPException(status_code=400, detail="Email already exists")

            cursor.execute(
                "INSERT INTO users (email, password, role, name, age, phone, office) VALUES (%s, %s, %s, %s, %s, %s, %s)",
                (email, password, role, name, age, phone, office)
            )
            db.commit()
        return {"message": "Signup successful", "email": email, "role": role}
    finally:
        db.close()

@app.post("/login")
def login(email: str = Form(...), password: str = Form(...)):
    db = get_db()
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT * FROM users WHERE email = %s AND password = %s", (email, password))
            user = cursor.fetchone()
            if not user:
                raise HTTPException(status_code=401, detail="Invalid credentials")

        return {"message": "Login successful", "email": user["email"], "role": user["role"]}
    finally:
        db.close()
