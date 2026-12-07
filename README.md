# COMP3123 – Assignment 2
## Employee Management System

**Student Name:** Guielle Franco  
**Student ID:** 101364236  
**Course:** COMP3123 – Full Stack Development I

## 1. Project Overview

The Employee Management System is a full-stack web application that allows registered users to securely manage their employee records. This project extends the Assignment 1 REST API with additional security features, employee search functionality, profile picture uploads and a React frontend.

Each authenticated user can only access, create, update, search and delete their own employee records.

## 2. Technologies Used

### Frontend
- React
- Vite
- React Router DOM
- Axios
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Helmet
- Express Rate Limit
- Express Validator
- Winston
- Multer
- Cloudinary
- File Type

### Development and Deployment
- Git and GitHub
- Postman
- Visual Studio Code
- Vercel

## 3. Application Architecture

The application follows a client-server architecture.

React Frontend → Axios REST API Requests → Express Backend → MongoDB Atlas

The backend also communicates with Cloudinary to upload, retrieve and delete employee profile pictures.

The frontend does not communicate directly with MongoDB. Database operations are performed exclusively through the backend API.

## 4. Project Structure

```
101364236_comp3123_assignment2_reactjs/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── vercel.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── .env.example
│   └── vercel.json
├── .gitignore
└── README.md
```

## 5. Application Features

- User registration and authentication
- Password hashing using bcrypt
- JWT-based authentication
- Persistent login sessions
- Protected frontend routes
- Employee creation, viewing, updating and deletion
- Employee ownership enforcement
- Employee search by department or position
- Employee profile picture upload and preview
- Cloudinary image storage
- Client-side and server-side validation
- User-friendly error messages
- Loading and empty states
- Employee deletion confirmation
- Responsive user interface
- Logout and session expiration handling
- Authentication rate limiting
- Application logging
- Backend health monitoring

## 6. Local Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/guiellefranco/101364236_comp3123_assignment2_reactjs.git
cd 101364236_comp3123_assignment2_reactjs
```

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Configure the environment variables in the backend `.env` file using valid MongoDB Atlas and Cloudinary credentials.

Start the backend:

```bash
node index.js
```

Backend URL: http://localhost:3000

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend URL: http://localhost:5173

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## 7. Environment Variables

### Backend

| Variable | Description |
|---|---|
| MONGODB_URI | MongoDB Atlas database connection string |
| JWT_SECRET | Secret used to sign and verify JWT tokens |
| PORT | Local backend port, normally 3000 |
| CORS_ORIGIN | Allowed frontend origin |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |

The MongoDB database name is `comp3123_assignment2`.

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Base URL of the backend REST API |

Local configuration:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Actual credentials and secret values are excluded from version control. Example environment files are provided for configuration purposes.

## 8. REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/user/signup | Register a new user |
| POST | /api/v1/user/login | Authenticate and receive JWT |

### Employee Management

All employee endpoints require a valid Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/v1/emp/employees | Retrieve owned employees |
| POST | /api/v1/emp/employees | Create an employee |
| GET | /api/v1/emp/employees/:eid | Retrieve an employee |
| PUT | /api/v1/emp/employees/:eid | Update an employee |
| DELETE | /api/v1/emp/employees?eid=ID | Delete an employee |
| GET | /api/v1/emp/employees/search | Search owned employees |

### Search Examples

```text
/api/v1/emp/employees/search?department=IT
/api/v1/emp/employees/search?position=Developer
/api/v1/emp/employees/search?department=IT&position=Developer
```

Search supports case-insensitive partial matching. When both parameters are supplied, employees matching either search condition are returned. All results are restricted to the authenticated user's records.

### Health Monitoring

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Application and database health |

## 9. Authentication and Authorization

Passwords are hashed using bcrypt before being stored in MongoDB.

After successful login, the backend issues a JWT with a one-hour expiration period. The frontend stores the token in localStorage to maintain authentication across browser refreshes.

A centralized Axios request interceptor attaches the token to protected requests:

```text
Authorization: Bearer JWT_TOKEN
```

The backend verifies the token before processing employee requests.

Every employee record contains a `created_by` field referencing the user who created it. Employee database queries are restricted using this field to prevent unauthorized access.

Invalid or expired sessions are cleared by the Axios response interceptor, and protected routes redirect the user to the login page.

## 10. Security Implementation

The following security measures are implemented:

- Password hashing using bcrypt
- JWT authentication and expiration
- Employee ownership enforcement
- Helmet HTTP security headers
- Authentication rate limiting of five requests per 15 minutes per IP address
- Restricted CORS configuration
- Express Validator input validation
- Mongoose schema validation
- Safe search parameter handling
- Centralized error handling
- Environment-based secret management
- Profile picture MIME type and file signature validation
- Maximum image upload size of 2 MB
- Unique image identifiers

Sensitive information such as passwords, JWT tokens and database credentials is not intentionally included in application logs.

## 11. Employee Profile Pictures

Employee creation and update endpoints support multipart/form-data requests.

The image field is named `profile_picture`.

Supported formats:

- JPEG
- PNG
- WebP

Maximum file size: 2 MB.

Images are uploaded to Cloudinary using unique identifiers. MongoDB stores the image URL and Cloudinary public identifier rather than raw image data.

When an employee picture is replaced or an employee is deleted, the backend attempts to remove the previous image from Cloudinary.

Cloudinary provides persistent image storage suitable for cloud deployments where the local filesystem is temporary.

## 12. Frontend Routes

| Route | Description |
|---|---|
| /login | User login |
| /signup | User registration |
| /employees | Employee list and search |
| /employees/add | Add employee |
| /employees/:id | View employee details |
| /employees/:id/edit | Edit employee |

Employee routes require authentication.

React Context manages authentication state, while reusable components provide navigation, protected routes, employee forms and profile picture display.

## 13. Logging and Health Monitoring

Winston provides structured application logging.

Local log files:

- backend/logs/combined.log
- backend/logs/error.log

Logs include timestamps, request methods, endpoint paths, response status codes and request durations.

In Vercel, logs are written to the console instead of local files.

The health endpoint provides application status, database connectivity, uptime and a timestamp.

Example successful response:

```json
{
    "status": "healthy",
    "database": "connected",
    "uptime": 12.34,
    "timestamp": "2026-12-06T00:00:00.000Z"
}
```

## 14. Testing

Backend functionality was tested locally using Postman, including:

- User registration and login
- Invalid credentials and duplicate registration
- JWT authentication
- Employee CRUD operations
- Employee search
- Profile picture upload and replacement
- Invalid file type and oversized file rejection
- Authentication rate limiting
- Health monitoring
- Unauthorized employee access

Two-user ownership testing was performed to verify that users cannot retrieve, search, update or delete employee records belonging to another user.

The React frontend was tested locally for authentication, session persistence, employee management, search, profile picture functionality and logout.

## Testing and Deployment Evidence

A comprehensive PDF containing screenshots of backend API testing,
security validation, MongoDB integration, employee CRUD operations,
search functionality, profile picture management, and Vercel deployment
is available below.

[View Testing and Deployment Evidence (PDF)](docs/101364236_Assignment2_Testing_Evidence.pdf)


### Sample Test Accounts

These accounts are intended for demonstration purposes only.

| User | Email | Password |
|---|---|---|
| User A | testusera@example.com | TestUserA123! |
| User B | testuserb@example.com | TestUserB123! |

## 15. Cloud Deployment

The frontend and backend are deployed as separate Vercel projects from the same GitHub repository.

**GitHub Repository:**

https://github.com/guiellefranco/101364236_comp3123_assignment2_reactjs

**Frontend Deployment:**

https://frontend-kohl-iota-97.vercel.app

**Backend Deployment:**

https://101364236-comp3123-assignment2-reac.vercel.app

**Backend Health Endpoint:**

https://101364236-comp3123-assignment2-reac.vercel.app/health

MongoDB Atlas provides cloud database storage, while Cloudinary provides persistent profile picture storage.

## 16. Known Limitations

- The in-memory rate limiter does not share counters across separate serverless instances.
- JWT tokens stored in localStorage are accessible to JavaScript and require protection against cross-site scripting.
- Cloudinary image URLs are publicly accessible to anyone who knows the URL.
- Image cleanup is performed on a best-effort basis.
- The deployed frontend currently experiences a backend connectivity issue. Local application functionality has been tested successfully, and cloud connectivity troubleshooting is ongoing.

## 17. Author

Guielle Franco  
Student ID: 101364236  
Computer Programming and Analysis  
George Brown College