from psycopg2.extras import DictCursor
from .pg_connector import get_connection

class Borrow:
    @staticmethod
    def borrow_book(user_id, book_id):
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)

        # Check quantity
        cursor.execute("SELECT quantity FROM books WHERE id = %s", (book_id,))
        book = cursor.fetchone()
        if not book or book["quantity"] <= 0:
            cursor.close()
            conn.close()
            return False  # Hết sách

        # Insert borrow record
        cursor.execute(
            "INSERT INTO borrow_records (user_id, book_id, borrowed_at) VALUES (%s, %s, NOW())",
            (user_id, book_id)
        )

        # Update book remaining
        cursor.execute(
            "UPDATE books SET remaining = remaining - 1 WHERE id = %s",
            (book_id,)
        )

        conn.commit()
        cursor.close()
        conn.close()
        return True

    @staticmethod
    def return_book(userid, bookid):
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)

        # Check if this user has borrowed this specific book and it’s not yet returned
        cursor.execute("""
            SELECT id FROM borrow_records 
            WHERE user_id = %s AND book_id = %s AND status = 'borrowed'
        """, (userid, bookid))
        record = cursor.fetchone()

        if not record:
            cursor.close()
            conn.close()
            return False

        borrow_id = record["id"]

        # Mark as returned
        cursor.execute("""
            UPDATE borrow_records 
            SET returned_at = NOW(), status='returned' 
            WHERE id = %s
        """, (borrow_id,))

        # Increase book remaining quantity
        cursor.execute("""
            UPDATE books 
            SET remaining = remaining + 1 
            WHERE id = %s
        """, (bookid,))

        conn.commit()
        cursor.close()
        conn.close()
        return True


    @staticmethod
    def get_borrowed_book(user_id):
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)

        cursor.execute(
            """
            SELECT b.*, br.borrowed_at, br.returned_at
            FROM borrow_records br
            JOIN books b ON br.book_id = b.id
            WHERE br.user_id = %s
            """,
            (user_id,)
        )

        results = cursor.fetchall()
        cursor.close()
        conn.close()
        return results
    @staticmethod
    def get_borrow_history():
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)

        cursor.execute("""
            SELECT 
                b.*, 
                br.borrowed_at, 
                br.returned_at, 
                u.username
            FROM borrow_records br
            JOIN books b ON br.book_id = b.id
            JOIN users u ON br.user_id = u.id;
        """)

        results = cursor.fetchall()
        cursor.close()
        conn.close()
        return {"success": True, "history": results}
    def statistics_dashboard():
        conn = get_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)

        # Tổng lượt mượn
        cursor.execute("SELECT COUNT(*) AS total_borrows FROM borrow_records;")
        total_borrows = cursor.fetchone()["total_borrows"]

        # Tổng lượt trả
        cursor.execute("SELECT COUNT(*) AS total_returns FROM borrow_records WHERE returned_at IS NOT NULL;")
        total_returns = cursor.fetchone()["total_returns"]

        # Người dùng đã mượn
        cursor.execute("SELECT COUNT(DISTINCT user_id) AS users_borrowed FROM borrow_records;")
        num_user_borrow = cursor.fetchone()["users_borrowed"]

        # Tổng tài nguyên
        cursor.execute("SELECT COUNT(*) AS total_books FROM books;")
        total_books = cursor.fetchone()["total_books"]

        # Top sách được mượn nhiều nhất
        cursor.execute("""
            SELECT 
                b.title AS book_title,
                b.author,
                COUNT(br.id) AS borrow_count
            FROM borrow_records br
            JOIN books b ON br.book_id = b.id
            GROUP BY b.id, b.title, b.author
            ORDER BY borrow_count DESC
            LIMIT 5;
        """)
        top_borrowed_books = cursor.fetchall()

        # Top người dùng mượn nhiều nhất
        cursor.execute("""
            SELECT 
                u.fullname,
                COUNT(br.id) AS borrow_count
            FROM borrow_records br
            JOIN users u ON br.user_id = u.id
            GROUP BY u.id, u.fullname
            ORDER BY borrow_count DESC
            LIMIT 5;
        """)
        top_borrowed_users = cursor.fetchall()

        conn.close()

        return {
            "total_borrows": total_borrows,
            "total_returns": total_returns,
            "num_user_borrow": num_user_borrow,
            "total_books": total_books,
            "top_borrowed_books": top_borrowed_books,
            "top_borrowed_users": top_borrowed_users
        }
