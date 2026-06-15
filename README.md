# Internship Project

A full-stack web application developed as part of an internship project. The application includes a frontend interface, Node.js backend services, and MySQL database integration for managing and storing application data.

## Features

* User-friendly interface
* Backend API built with Node.js
* MySQL database integration
* CRUD operations
* Responsive design
* Database export included for easy setup

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* React (if applicable)

### Backend

* Node.js
* Express.js

### Database

* MySQL
* XAMPP

## Project Structure

```text
SKYLINE/
├── database/
│   └── skyline.sql
├── demo/
├── skyline_server/
├── package.json
├── package-lock.json
└── README.md
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/internship_project.git
cd internship_project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Database

1. Start Apache and MySQL using XAMPP.
2. Open phpMyAdmin.
3. Create a new database.
4. Import the SQL file located in:

```text
database/skyline.sql
```

### 4. Update Database Configuration

Configure your database credentials in the backend configuration file.

Example:

```javascript
host: "localhost",
user: "root",
password: "",
database: "skyline"
```

### 5. Start the Application

Backend:

```bash
npm start
```

or

```bash
node server.js
```

Frontend (if separate):

```bash
npm run dev
```

## Database

The repository includes an SQL export file that can be imported into MySQL using phpMyAdmin.

Location:

```text
database/skyline_db.sql
```

## Author

Developed as part of an internship project to gain practical experience in full-stack web development using Node.js, MySQL, and modern web technologies.
