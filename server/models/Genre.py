import psycopg2
from psycopg2.extras import DictCursor
from fastapi import HTTPException
from .pg_connector import get_connection  # hàm kết nối Neon PostgreSQL

class Genre:
    @staticmethod
    def get_all():
        try:
            conn = get_connection()
            cursor = conn.cursor(cursor_factory=DictCursor)
            cursor.execute("SELECT * FROM genre")
            results = cursor.fetchall()
            cursor.close()
            conn.close()
            return results
        except Exception as e:
            print(f"❌ Error fetching genres: {e}")
            raise HTTPException(status_code=500, detail="Lỗi truy xuất thể loại.")
