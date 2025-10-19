import psycopg2
import psycopg2.extras
from psycopg2.extras import DictCursor
from .pg_connector import get_connection  
from werkzeug.security import generate_password_hash, check_password_hash

class User:
    @staticmethod
    def check_login(username, password):
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        cursor.execute(
            "SELECT id, passwordhash, role FROM \"users\" WHERE username=%s",
            (username,)
        )
        result = cursor.fetchone()
        if result is None:
            return None
        
        if check_password_hash(result['passwordhash'], password):
            return result['id'], result['role']
        return None

    @staticmethod
    def signup(username, email, password, fullname, role):
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM \"users\" WHERE username = %s", (username,))
        if cursor.fetchone():
            return {"success": False, "error": "Username already exists"}

        cursor.execute("SELECT * FROM \"users\" WHERE email = %s", (email,))
        if cursor.fetchone():
            return {"success": False, "error": "Email already exists"}

        hashed_pw = generate_password_hash(password)
        cursor.execute(
            "INSERT INTO \"users\" (username, email, passwordhash, fullname, role) VALUES (%s, %s, %s, %s, %s)",
            (username, email, hashed_pw, fullname, role)
        )
        conn.commit()
        return {"success": True}

    @staticmethod
    def addtofavourite(id, book_id):
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO Favourite(id, bookid) VALUES (%s, %s)",
            (id, book_id)
        )
        conn.commit()
    def delete_user(user_id):
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM users WHERE id = %s", (user_id,))
        conn.commit()
        cursor.close()
        conn.close()
        return {"success": True}
    
    def get_all_user():
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)
        try:
            cursor.execute("""
                SELECT id, username, fullname, email, role
                FROM users
                ORDER BY id;
            """)
            rows = cursor.fetchall()              # returns list of DictRow
            return [dict(r) for r in rows]        # convert each row to plain dict
        finally:
            conn.close()
    def update_profile(username, password, email, fullname, id):
        conn = get_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("SELECT * FROM users WHERE id = %s", (id,))
            if not cursor.fetchone():
                return {"success": False, "error": "User not found"}

            hashed_pw = generate_password_hash(password)
            cursor.execute("""
                UPDATE users
                SET username = %s, email = %s, passwordhash = %s, fullname = %s
                WHERE id = %s
            """, (username, email, hashed_pw, fullname, id))

            conn.commit()
            return {"success": True, "message": "Profile updated successfully"}
        except Exception as e:
            conn.rollback()
            return {"success": False, "error": str(e)}
        finally:
            cursor.close()
            conn.close()


