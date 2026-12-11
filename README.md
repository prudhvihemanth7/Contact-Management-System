# ContactHub - Contact Management System

A full-stack Contact Management System built using Python,
FastAPI, MySQL, HTML, CSS, and JavaScript.

## Project Overview

ContactHub is a web application that allows users to create,
view, update, delete, and search contacts through a modern
and responsive dashboard.

## Features

- Create, read, update, and delete contacts
- Real-time contact search
- Dynamic dashboard statistics
- Responsive user interface
- Add and edit contact forms
- Input validation and error handling
- RESTful API integration
- MySQL database connectivity
- Environment-based database configuration
- Interactive Swagger API documentation

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | MySQL |
| API Testing | Swagger UI |
| Server | Uvicorn |
| Version Control | Git and GitHub |

## System Architecture

Frontend (HTML, CSS, JavaScript)
              |
          REST API
              |
       FastAPI Backend
              |
        MySQL Database

## Project Structure

    Contact-Management-System/
    ├── frontend/
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    ├── main.py
    ├── database.py
    ├── schema.sql
    ├── requirements.txt
    ├── .env.example
    ├── .gitignore
    └── README.md

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API status |
| GET | /test-db | Test database connection |
| POST | /contacts | Add a contact |
| GET | /contacts | Get all contacts |
| GET | /contacts/{contact_id} | Get contact by ID |
| PUT | /contacts/{contact_id} | Update contact |
| DELETE | /contacts/{contact_id} | Delete contact |
| GET | /contacts/search/{name} | Search contacts |

## Installation and Setup

### 1. Create a virtual environment

    python -m venv venv

### 2. Activate the virtual environment (Windows)

    .\venv\Scripts\Activate.ps1

### 3. Install dependencies

    pip install -r requirements.txt

### 4. Configure MySQL

Execute schema.sql in MySQL to create the database and table.

Copy .env.example to .env and configure your MySQL credentials.

### 5. Start the backend

    uvicorn main:app --reload

### 6. Start the frontend in another terminal

    cd frontend
    python -m http.server 5500

### 7. Access the application

- Frontend: http://localhost:5500
- Backend: http://127.0.0.1:8000
- Swagger API: http://127.0.0.1:8000/docs

## Future Enhancements

- User authentication and authorization
- Contact categories
- Import and export contacts
- Pagination
- Cloud deployment

## Learning Outcomes

- REST API development using FastAPI
- MySQL database integration
- CRUD operations
- Frontend and backend communication
- Input validation and error handling
- Environment variable configuration


