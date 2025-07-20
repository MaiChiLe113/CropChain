from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
import pymysql
from datetime import datetime

blog_router = APIRouter()

def get_db():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",
        database="cropchain",
        cursorclass=pymysql.cursors.DictCursor,
    )

@blog_router.get("/api/blog-posts")
async def get_blog_posts():
    """Get all published blog posts"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            query = """
            SELECT 
                id,
                title,
                content,
                category,
                featured_image,
                created_at
            FROM blog_posts 
            WHERE published = true 
            ORDER BY created_at DESC
            """
            
            cursor.execute(query)
            posts = cursor.fetchall()
            
            # Convert datetime to string for JSON serialization
            for post in posts:
                if post['created_at']:
                    post['created_at'] = post['created_at'].isoformat()
            
            return posts
            
    except Exception as e:
        print(f"Error fetching blog posts: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch blog posts")
    finally:
        db.close()

@blog_router.get("/api/blog-posts/{post_id}")
async def get_blog_post(post_id: int):
    """Get single blog post by ID"""
    db = get_db()
    try:
        with db.cursor() as cursor:
            query = """
            SELECT 
                id,
                title,
                content,
                category,
                featured_image,
                created_at
            FROM blog_posts 
            WHERE id = %s AND published = true
            """
            
            cursor.execute(query, (post_id,))
            post = cursor.fetchone()
            
            if not post:
                raise HTTPException(status_code=404, detail="Blog post not found")
                
            # Convert datetime to string for JSON serialization
            if post['created_at']:
                post['created_at'] = post['created_at'].isoformat()
            
            return post
            
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching blog post: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch blog post")
    finally:
        db.close()