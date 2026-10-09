# 🚀 FlowBoard – Real-Time Collaborative Kanban Board

<p align="center">

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--Time-black?logo=socketdotio)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![Swagger](https://img.shields.io/badge/Swagger-API%20Documentation-85EA2D?logo=swagger)

</p>

---

## 📖 Overview

FlowBoard is a full-stack Kanban project built with React, Express, MongoDB, and Socket.IO. Users can register, sign in, manage tasks, and see board changes in real time.

The backend provides signup and login endpoints, request validation, API documentation, security middleware, and rate limiting. Signed-in clients authenticate their Socket.IO connections before reading or changing tasks.

---

## 🌐 Local URLs

### Frontend

> Run locally at http://localhost:5173

### Backend

> Run locally at http://localhost:5000

### Swagger API

> http://localhost:5000/api-docs
# ✨ Features

## 📋 Task Management

- Create, edit, and delete tasks
- Organize tasks across **To Do**, **In Progress**, and **Done** columns
- Drag and drop tasks between columns using **@hello-pangea/dnd**
- Real-time task synchronization across connected users
- Rich task cards with:
  - Title & Description
  - Priority (High, Medium, Low)
  - Category (Bug, Feature, Enhancement)
  - Due Date
  - Assignee Information

---

## 🔍 Search & Filtering

- Search across task title and description
- Filter tasks by priority
- Filter tasks by category
- One-click reset for all filters

---

## 📊 Analytics Dashboard

Real-time project insights powered by **Recharts**

- Tasks by Status
- Tasks by Category
- Completion Percentage
- High Priority Task Counter
- Progress Overview

Analytics update instantly whenever tasks are modified.

---

## 🔐 Authentication

- User Registration
- Secure User Login
- JWT-based Authentication
- Password Hashing using bcrypt
- JWT-authenticated Socket.IO connections

---

## ⚡ Real-Time Collaboration

FlowBoard uses **Socket.IO** to synchronize task updates in real time.

Whenever a signed-in user

- Creates a task
- Updates a task
- Deletes a task
- Moves a task

all connected users instantly receive the updated board without refreshing the page.

All signed-in users currently share one board. Separate workspaces and per-user task access are not implemented.

---

## 🌐 REST API

The backend exposes versioned REST APIs following RESTful principles.

Current API Version

```
/api/v1
```

Authentication APIs

```
POST /api/v1/auth/signup

POST /api/v1/auth/login
```

---

## 📚 API Documentation

Interactive API documentation is available using **Swagger UI**.

Developers can

- Explore APIs
- Test endpoints
- View request bodies
- View responses

without using Postman.

---

## 🛡 Backend Features

FlowBoard follows modern backend engineering practices by integrating

- JWT Authentication
- Password Hashing (bcrypt)
- Express Validator
- Helmet Security Middleware
- Morgan HTTP Request Logging
- Express Rate Limiting
- Environment Variables
- API Versioning
- Separate middleware and validation modules

---

## 💾 Database

- MongoDB
- Mongoose ODM
- Schema-based Data Models
# 🛠 Tech Stack

| Category | Technologies |
|-----------|--------------|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Authentication** | JWT, bcrypt |
| **Real-Time Communication** | Socket.IO |
| **API Documentation** | Swagger (OpenAPI) |
| **Validation** | express-validator |
| **Security** | Helmet, Express Rate Limit |
| **Logging** | Morgan |
| **Charts & Analytics** | Recharts |
| **Drag & Drop** | @hello-pangea/dnd |
| **Version Control** | Git, GitHub |

---

# 🏗 System Architecture

```
                          ┌──────────────────────┐
                          │    React Frontend    │
                          │   (TypeScript/Vite)  │
                          └──────────┬───────────┘
                                     │
                    REST API + Socket.IO Events
                                     │
                                     ▼
                          ┌──────────────────────┐
                          │    Express Backend   │
                          │      Node.js API     │
                          └──────────┬───────────┘
                                     │
                  ┌──────────────────┴──────────────────┐
                  │                                     │
                  ▼                                     ▼
         JWT Authentication                   Socket.IO Server
                  │                                     │
                  └──────────────────┬──────────────────┘
                                     │
                                     ▼
                          ┌──────────────────────┐
                          │      MongoDB         │
                          │     (Mongoose)       │
                          └──────────────────────┘
```

---

# ⚙ Backend Architecture

The backend uses separate modules for its data models, request validation, rate limiting, and error handling.

```
Client Request
       │
       ▼
Express auth endpoint or authenticated Socket.IO connection
       │
       ├── Auth endpoint: validate request, then register or sign in
       │
       └── Socket event: read or update shared tasks in MongoDB
                              │
                              ▼
                    Broadcast board changes
```

---

# 📂 Project Structure

```
FlowBoard
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── hooks
│   │   ├── pages
│   │   ├── services
│   │   └── types
│   ├── tests
│   ├── package.json
│   └── vite.config.ts
├── backend
│   ├── config
│   ├── models
│   ├── src
│   │   ├── middleware
│   │   ├── routes
│   │   ├── server.js
│   │   └── validators
│   └── package.json
│
├── README.md
```

---

# 🚀 Backend Highlights

✔ Versioned REST APIs (`/api/v1`)

✔ JWT Authentication

✔ Password Hashing (bcrypt)

✔ Swagger API Documentation

✔ Request Validation

✔ Helmet Security Middleware

✔ Morgan HTTP Logging

✔ Rate Limiting

✔ MongoDB with Mongoose ODM

✔ Socket.IO Real-Time Synchronization

✔ Environment Variable Configuration

✔ Separate Middleware and Validation Modules
# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|----------|--------------------------|---------------------------|
| POST | `/api/v1/auth/signup` | Register a new user |
| POST | `/api/v1/auth/login` | Authenticate user |

---

## Task Events (Socket.IO)

| Event | Description |
|---------|-----------------------------|
| `task:create` | Create a new task |
| `task:update` | Update an existing task |
| `task:delete` | Delete a task |
| `task:move` | Move task between columns |
| `sync:tasks` | Synchronize tasks across all connected clients |

---

# 🔒 Security

FlowBoard follows several backend security best practices.

- JWT Authentication
- Password Hashing using bcrypt
- JWT-authenticated Socket.IO connections
- Request Validation using express-validator
- Helmet Security Middleware
- Express Rate Limiting
- Morgan HTTP Request Logging
- Environment Variables using dotenv

---

# 📚 Swagger API Documentation

Interactive API documentation is available through Swagger UI.

```
http://localhost:5000/api-docs
```

The Swagger documentation allows developers to

- Explore available APIs
- View request and response schemas
- Execute API requests directly from the browser
- Test authentication endpoints without Postman

---

# ⚙ Environment Variables

## Backend (`backend/.env`)

```env
MONGO_URI=mongodb+srv://<database-user>:<password>@<cluster-host>/flowboard?retryWrites=true&w=majority
JWT_SECRET=<a-long-random-secret>
PORT=5000
CLIENT_URL=http://localhost:5173
PUBLIC_API_URL=http://localhost:5000
```

---

## Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000
```

---

# 🚀 Installation

## Open the Project

Open PowerShell in the project root, which contains this README and the `frontend` and `backend` folders.

---

## Backend Setup

From the project root, copy the backend example file and fill in your MongoDB URI and a long random JWT secret:

```powershell
Copy-Item backend/.env.example backend/.env
```

Then, in the first PowerShell window, start the backend:

```powershell
cd backend
npm install
npm start
```

Backend runs on

```
http://localhost:5000
```

---

## Frontend Setup

In a second PowerShell window, from the project root, copy the frontend example file:

```powershell
Copy-Item frontend/.env.example frontend/.env
```

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🌍 Deployment

## Frontend

Vercel

## Backend

Render

## Database

MongoDB Atlas

When deploying, set `CLIENT_URL` to the frontend’s exact origin and `VITE_API_URL` to the backend’s public origin. Set `PUBLIC_API_URL` to the backend’s public origin so Swagger uses the deployed API.

Set the deployment root directories to `frontend` for Vercel and `backend` for Render. Build the frontend with `npm run build` and start the backend with `npm start`.

---

# ✅ Build Check

From the project root, check the frontend TypeScript and production build with:

```powershell
cd frontend
npm run build
```

---

# 🔮 Future Improvements

- Team Workspaces
- Task Labels
- File Attachments
- Email Notifications
- Activity Timeline
- Calendar View
- Task Comments
- Dark Mode
- Docker Support
- CI/CD Pipeline

---

# 💡 Key Learning Outcomes

This project helped me gain hands-on experience with

- Building scalable REST APIs
- JWT Authentication
- Secure password hashing
- Real-time communication using Socket.IO
- API documentation using Swagger
- Backend request validation
- Production security middleware
- MongoDB schema design
- Express middleware architecture
- Git-based development workflow

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome.

Feel free to fork the repository and submit a pull request.
# 👩‍💻 Author

**Shruti Garg**

---

# ⭐ If you found this project useful, consider giving it a star!

