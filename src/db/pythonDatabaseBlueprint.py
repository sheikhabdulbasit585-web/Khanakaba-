"""
================================================================================
KHANA KABA (خانہ کعبہ) - PYTHON DATABASE BLUEPRINT & ORM ARCHITECTURE
Entities, Attributes, Relationships, Identifiers & All Website Feature Functions
================================================================================
"""

import sqlite3
from typing import List, Dict, Any, Optional

DB_NAME = "khanakaba.db"

def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_database():
    """
    Initializes SQLite Database demonstrating Entities, Attributes, Identifiers (PK),
    and Relationships (FK) for all website features.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. ENTITY: User
    # Identifier: id (PK)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            role TEXT DEFAULT 'user',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    """)

    # 2. ENTITY: QuranBookmark
    # Identifier: id (PK), Relationship: user_id -> users(id)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS quran_bookmarks (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            surah_number INTEGER NOT NULL,
            ayah_number INTEGER NOT NULL,
            note TEXT,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
    """)

    # 3. ENTITY: QuizSession
    # Identifier: id (PK), Relationship: user_id -> users(id)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS quiz_sessions (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            category TEXT NOT NULL,
            score INTEGER NOT NULL,
            total_questions INTEGER NOT NULL,
            completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        );
    """)

    # 4. ENTITY: ZakatRecord
    # Identifier: id (PK), Relationship: user_id -> users(id)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS zakat_records (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            total_assets REAL NOT NULL,
            zakat_due REAL NOT NULL,
            calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        );
    """)

    # 5. ENTITY: AiContentLog
    # Identifier: id (PK)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS ai_content_logs (
            id TEXT PRIMARY KEY,
            content_type TEXT NOT NULL,
            topic TEXT,
            generated_text TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    """)

    # 6. ENTITY: SupportMessage
    # Identifier: id (PK)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS support_messages (
            id TEXT PRIMARY KEY,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            status TEXT DEFAULT 'Unread',
            submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    """)

    conn.commit()
    conn.close()
    print("Database schema initialized successfully with all entities, attributes, identifiers, and relationships.")

# ==============================================================================
# PYTHON FUNCTIONS FOR ALL WEBSITE FEATURES (CRUD OPERATIONS)
# ==============================================================================

# 1. User Management Functions
def create_user(user_id: str, name: str, email: str, role: str = 'user') -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT OR REPLACE INTO users (id, name, email, role) VALUES (?, ?, ?, ?)", (user_id, name, email, role))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error creating user: {e}")
        return False

def get_user_by_email(email: str) -> Optional[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
    row = cursor.fetchone()
    conn.close()
    return dict(row) if row else None

# 2. Quran Bookmark Functions (Relationship with User)
def add_quran_bookmark(bookmark_id: str, user_id: str, surah_number: int, ayah_number: int, note: str = "") -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO quran_bookmarks (id, user_id, surah_number, ayah_number, note) VALUES (?, ?, ?, ?, ?)", 
                       (bookmark_id, user_id, surah_number, ayah_number, note))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error adding bookmark: {e}")
        return False

def get_user_bookmarks(user_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM quran_bookmarks WHERE user_id = ?", (user_id,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

# 3. Quiz Session Functions (Relationship with User)
def save_quiz_session(session_id: str, user_id: Optional[str], category: str, score: int, total_questions: int) -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO quiz_sessions (id, user_id, category, score, total_questions) VALUES (?, ?, ?, ?, ?)",
                       (session_id, user_id, category, score, total_questions))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error saving quiz session: {e}")
        return False

def get_quiz_history(user_id: Optional[str] = None) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    if user_id:
        cursor.execute("SELECT * FROM quiz_sessions WHERE user_id = ? ORDER BY completed_at DESC", (user_id,))
    else:
        cursor.execute("SELECT * FROM quiz_sessions ORDER BY completed_at DESC LIMIT 50")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

# 4. Zakat Record Functions
def save_zakat_record(record_id: str, user_id: Optional[str], total_assets: float, zakat_due: float) -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO zakat_records (id, user_id, total_assets, zakat_due) VALUES (?, ?, ?, ?)",
                       (record_id, user_id, total_assets, zakat_due))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error saving zakat record: {e}")
        return False

# 5. AI Content Log Functions
def log_ai_content(log_id: str, content_type: str, topic: str, generated_text: str) -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO ai_content_logs (id, content_type, topic, generated_text) VALUES (?, ?, ?, ?)",
                       (log_id, content_type, topic, generated_text))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error logging AI content: {e}")
        return False

# 6. Support Message Functions
def create_support_message(msg_id: str, full_name: str, email: str, subject: str, message: str) -> bool:
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO support_messages (id, full_name, email, subject, message) VALUES (?, ?, ?, ?, ?)",
                       (msg_id, full_name, email, subject, message))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error creating support message: {e}")
        return False

if __name__ == "__main__":
    init_database()
    print("Python database blueprint executed successfully.")
