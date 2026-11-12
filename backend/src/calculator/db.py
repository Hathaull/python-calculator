import sqlite3

#set up the database
def initialize_database() -> None:
    conn = sqlite3.connect("history.db")
    #A cursor isn't necessary to make SQL statements, it is an object that helps us process the results of SQL statemetns
    cursor = conn.cursor()

    cursor.execute(""" CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY,
        expression TEXT NOT NULL,
        result TEXT NOT NULL
    )
    """)

    conn.commit()
    conn.close()


#retrieve all rows 
def get_history() -> list[tuple[str, str]]:
    conn = sqlite3.connect("history.db")
    cursor = conn.cursor()

    res = cursor.execute("SELECT expression, result FROM history ORDER BY id DESC")
    history = res.fetchall()

    conn.close()

    return history

#delete all rows 
def del_history() -> None:
    conn = sqlite3.connect("history.db")
    cursor = conn.cursor()

    cursor.execute("DELETE FROM history")

    conn.commit()
    conn.close()

#add to history 
def add_history(exp: str, res: str) -> None:
    conn = sqlite3.connect("history.db")
    cursor = conn.cursor()

    cursor.execute("INSERT INTO history (expression, result) VALUES (?, ?)", (exp, res))

    conn.commit()
    conn.close()
