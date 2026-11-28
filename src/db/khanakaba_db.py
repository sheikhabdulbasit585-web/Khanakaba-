# import sqlite3 module
import sqlite3

# connect to the database file named ("khanakaba.db")
# if the file does not exist, sqlite will create it automatically
connection = sqlite3.connect("khanakaba.db")

# create a cursor object
# cursor is used to execute SQL queries
cursor = connection.cursor()

if __name__ == "__main__":
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS app_info (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            status TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    connection.commit()
    print("Connected to khanakaba.db and initialized cursor successfully.")
    connection.close()
