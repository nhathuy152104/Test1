from models.Book import Book

try:
    books = Book.get_all()
    print("✅ Connection OK — retrieved books:")
    for b in books:
        print(b)
except Exception as e:
    print("❌ Database connection failed:", e)