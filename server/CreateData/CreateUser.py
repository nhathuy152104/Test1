import os
import sys
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from werkzeug.security import generate_password_hash
from models.pg_connector import get_connection

def seed_users():
    conn = get_connection()
    cursor = conn.cursor()

    hashed_password_user = generate_password_hash("12345678")
    hashed_password_admin = generate_password_hash("12345678")

    cursor.execute("""
        INSERT INTO Users (Username, PasswordHash, Email, FullName, Role) VALUES
        (%s, %s, %s, %s, %s),
        (%s, %s, %s, %s, %s)
    """, (
        'user1', hashed_password_user, 'user@gmail.com', 'Nguyễn Văn A', 'user',
        'admin', hashed_password_admin, 'admin@gmail.com', 'Admin quản trị', 'admin'
    ))
    conn.commit()
    print("Seeded users successfully.")

seed_users()

