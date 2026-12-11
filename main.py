from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from database import get_connection

app = FastAPI(title="Contact Management System")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Contact Model
class Contact(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    phone: str = Field(min_length=1, max_length=15)
    email: str | None = Field(default=None, max_length=100)
    address: str | None = Field(default=None, max_length=255)


# Home API
@app.get("/")
def home():
    return {
        "message": "Contact Management API is running"
    }


# Test Database Connection
@app.get("/test-db")
def test_database():
    connection = get_connection()
    connection.close()

    return {
        "message": "MySQL connected successfully"
    }


# Add Contact
@app.post("/contacts", status_code=201)
def add_contact(contact: Contact):

    connection = get_connection()
    cursor = connection.cursor()

    try:
        query = """
        INSERT INTO contacts (name, phone, email, address)
        VALUES (%s, %s, %s, %s)
        """

        values = (
            contact.name,
            contact.phone,
            contact.email,
            contact.address
        )

        cursor.execute(query, values)
        connection.commit()

        return {
            "message": "Contact added successfully",
            "contact_id": cursor.lastrowid
        }

    finally:
        cursor.close()
        connection.close()


# Get All Contacts
@app.get("/contacts")
def get_contacts():

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM contacts ORDER BY id")
        contacts = cursor.fetchall()

        return {"contacts": contacts}

    finally:
        cursor.close()
        connection.close()


# Search Contact
@app.get("/contacts/search/{name}")
def search_contact(name: str):

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
        SELECT * FROM contacts
        WHERE name LIKE %s
        """

        cursor.execute(query, (f"%{name}%",))
        contacts = cursor.fetchall()

        return {"contacts": contacts}

    finally:
        cursor.close()
        connection.close()


# Get Contact by ID
@app.get("/contacts/{contact_id}")
def get_contact(contact_id: int):

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM contacts WHERE id = %s",
            (contact_id,)
        )

        contact = cursor.fetchone()

        if contact is None:
            raise HTTPException(
                status_code=404,
                detail="Contact not found"
            )

        return contact

    finally:
        cursor.close()
        connection.close()


# Update Contact
@app.put("/contacts/{contact_id}")
def update_contact(contact_id: int, contact: Contact):

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT id FROM contacts WHERE id = %s",
            (contact_id,)
        )

        if cursor.fetchone() is None:
            raise HTTPException(
                status_code=404,
                detail="Contact not found"
            )

        query = """
        UPDATE contacts
        SET name = %s,
            phone = %s,
            email = %s,
            address = %s
        WHERE id = %s
        """

        values = (
            contact.name,
            contact.phone,
            contact.email,
            contact.address,
            contact_id
        )

        cursor.execute(query, values)
        connection.commit()

        return {
            "message": "Contact updated successfully"
        }

    finally:
        cursor.close()
        connection.close()


# Delete Contact
@app.delete("/contacts/{contact_id}")
def delete_contact(contact_id: int):

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "DELETE FROM contacts WHERE id = %s",
            (contact_id,)
        )

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Contact not found"
            )

        connection.commit()

        return {
            "message": "Contact deleted successfully"
        }

    finally:
        cursor.close()
        connection.close()