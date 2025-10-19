import psycopg2
from psycopg2.extras import DictCursor
from .pg_connector import get_connection  # hàm kết nối PostgreSQL

class Favourite:
    @staticmethod
    def add_favourite(user_id, book_id):
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO favourite (user_id, book_id) VALUES (%s, %s)",
            (user_id, book_id)
        )
        conn.commit()
        cursor.close()
        conn.close()
        return True

    @staticmethod
    def remove_favourite(user_id, book_id):
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute(
            "DELETE FROM favourite WHERE user_id=%s AND book_id=%s",
            (user_id, book_id)
        )
        conn.commit()
        cursor.close()
        conn.close()
        return True

    @staticmethod
    def get_favourites(user_id):
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)
        cursor.execute(
            """
            SELECT b.*
            FROM favourite f
            JOIN books b ON f.book_id = b.id
            WHERE f.user_id=%s
            """,
            (user_id,)
        )
        results = cursor.fetchall()
        cursor.close()
        conn.close()
        return results
