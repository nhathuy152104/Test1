from .pg_connector import get_connection
from psycopg2.extras import RealDictCursor

class Book:
    @staticmethod
    def get_all():
        conn = get_connection()
        with conn.cursor(cursor_factory=RealDictCursor) as cursor:
            cursor.execute("SELECT * FROM books")
            results = cursor.fetchall()
        conn.close()
        return results

    @staticmethod
    def get_by_id(book_id):
        conn = get_connection()
        with conn.cursor(cursor_factory=RealDictCursor) as cursor:
            cursor.execute("SELECT * FROM books WHERE id = %s", (book_id,))
            result = cursor.fetchone()
        conn.close()
        return result
    
    def add_book(data):
        conn = get_connection()
        cursor = conn.cursor()

        try:
            cursor.execute("""
                INSERT INTO books (title, author, year, genre, quantity, coverurl, rating, remaining)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id, title, author, year, genre, quantity, coverurl, rating, remaining
            """, (
                data["title"], data["author"], data["year"],
                data["genre"], data["quantity"], data["coverurl"],
                0.0,  # default rating
                data["quantity"]  # initial remaining = total quantity
            ))

            new_book = cursor.fetchone()
            conn.commit()

            return {"success": True, "book": {
                "id": new_book[0],
                "title": new_book[1],
                "author": new_book[2],
                "year": new_book[3],
                "genre": new_book[4],
                "quantity": new_book[5],
                "coverurl": new_book[6]
            }}
        except Exception as e:
            conn.rollback()
            return {"success": False, "error": str(e)}
        finally:
            cursor.close()
            conn.close()



    @staticmethod
    def update_book(book_id,data):
        conn = get_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("""
                UPDATE books
                SET title=%s, author=%s, year=%s, genre=%s, quantity=%s, coverurl=%s
                WHERE id=%s
                RETURNING id;
            """, (
                data["title"], data["author"], data["year"],
                data["genre"], data["quantity"], data["coverurl"],
                book_id
            ))
            updated = cursor.fetchone()
            conn.commit()

            if updated:
                return {"success": True}
            else:
                return {"success": False, "error": "Book not found"}
        except Exception as e:
            conn.rollback()
            return {"success": False, "error": str(e)}
        finally:
            cursor.close()
            conn.close()


    @staticmethod
    def delete_book(book_id):
        conn = get_connection()
        with conn.cursor() as cursor:
            cursor.execute("SELECT id FROM books WHERE id=%s", (book_id,))
            book = cursor.fetchone()
            if not book:
                return {"success": False, "message": "Book not found"}
            
            cursor.execute("DELETE FROM books WHERE id=%s", (book_id,))
            conn.commit()
        conn.close()
        return {"success": True, "message": "Book deleted successfully"}

