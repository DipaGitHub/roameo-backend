# Roameo Backend API

Roameo is a platform designed to connect users with activities, locations, and vendor listings. This repository houses the backend REST API for the Roameo platform, built using Node.js, Express, and MySQL.

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express (v5.x)
- **Database**: MySQL (using `mysql2` driver)
- **Authentication**: JSON Web Tokens (JWT) & bcrypt for password hashing
- **API Documentation**: Swagger UI (`swagger-ui-express` & `swagger-jsdoc`)
- **File Uploads**: Multer
- **Dev Tools**: Nodemon

---

## Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16.x or higher recommended)
- [MySQL Server](https://www.mysql.com/)

---

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd roameo-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (or update the existing one) with your configuration:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=roameo
   DB_PORT=3306
   JWT_SECRET=your_jwt_secret_key
   UPLOAD_PATH=uploads
   ```

---

### Database Setup

Run the initialization script to create the database and run the initial schema:
```bash
node run-schema.js
```

---

### Running the Application

To start the server in development mode with hot-reloading (via Nodemon):
```bash
npm start
```

The server will run on the configured port (default is `5000` or `3000`).
- API base URL: `http://localhost:5000`
- Interactive API documentation: `http://localhost:5000/api-docs`

---

## API Endpoints Summary

The backend exposes the following API routes:

| Route Path | Description |
| :--- | :--- |
| `/api/auth` | User registration and authentication (signup, login, etc.) |
| `/api/profile` | View and edit user profile details, credentials, and address |
| `/api/categories` | Management of listing categories |
| `/api/listings` | Create, view, update, and manage vendor listings and accommodations |
| `/api/reviews` | Retrieve and submit reviews for listings |
| `/api/activities` | Activities search and retrieval |
| `/api/locations` | Retrieve location metadata (countries, states, cities) |
| `/api/admin` | Administrative routes for users, listings, and moderation |
| `/api/home` | Home page resources and discovery feeds |

---

## Project Structure

```text
├── config/             # Configuration files (Swagger, DB configs, etc.)
├── controllers/        # Route controllers containing business logic
├── database/           # Database scripts (schema.sql, migration scripts)
├── middleware/         # Custom Express middleware (auth verification, file upload limits, etc.)
├── models/             # Database model helper files
├── routes/             # Express routes defining request entrypoints
├── services/           # External service integration and helpers
├── uploads/            # Directory where user uploaded assets are stored
├── utils/              # Helper functions and utilities
├── app.js              # Application entrypoint
├── package.json        # Node.js project manifest
├── swagger.json        # Built-in API specification schema
└── run-schema.js       # Script to load database schema
```
