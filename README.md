#  Notes App (Full Stack)

A full-stack Notes application built using **Next.js, MongoDB, and Mongoose**, supporting authentication and complete CRUD functionality.

---

##  Live Demo

*  Deployed App: *https://my-notes-one-ochre.vercel.app/*

---

##  GitHub Repository

*  Repo Link: *https://github.com/Saurav3004/MyNotes.git*

---

##  Tech Stack

* **Frontend:** Next.js (App Router) + Tailwind CSS
* **Backend:** Next.js API Routes
* **Database:** MongoDB
* **ORM:** Mongoose
* **Authentication:** JWT (JSON Web Token)
* **Password Hashing:** bcryptjs

---

##  Features

###  Authentication

* User Registration
* User Login
* JWT-based authentication
* Protected routes (Dashboard)
* Logout functionality

---

###  Notes Management

####  Create Note

* Add title and description
* Stored securely with user reference

####  Read Notes

* View all notes (user-specific)
* Sorted by latest

####  Update Note

* Edit existing notes
* Changes persist in database

####  Delete Note

* Delete notes instantly
* UI updates immediately

---

###  Search

* Search notes by title
* Case-insensitive filtering

---

###  Loading States

* Loading indicators while:

  * Fetching notes
  * Creating notes
  * Updating notes
  * Deleting notes

---

##  Security

* Passwords are hashed using bcrypt
* JWT used for authentication
* Notes are **user-isolated** (no cross-user access)
* Protected API routes

---

##  Project Structure

```
src/
│
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── notes/
│   │
│   ├── login/
│   ├── register/
│   ├── dashboard/
│
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   ├── getUser.ts
│
├── models/
│   ├── User.ts
│   ├── Note.ts
│
├── hooks/
│   ├── useAuth.ts
```

---

##  Environment Variables

Create a `.env.local` file in the root:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

##  Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/Saurav3004/MyNotes.git
cd MyNotes
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Setup environment variables

Create `.env.local` and add:

```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

---

### 4. Run the development server

```
npm run dev
```

---

### 5. Open in browser

```
http://localhost:3000
```

---

##  API Endpoints

###  Auth

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |

---

###  Notes

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| GET    | `/api/notes`     | Get all notes |
| POST   | `/api/notes`     | Create note   |
| PUT    | `/api/notes/:id` | Update note   |
| DELETE | `/api/notes/:id` | Delete note   |

---

##  Testing

Use tools like:

* Postman
* Thunder Client

Add header:

```
Authorization: Bearer <your_token>
```

---

##  Future Improvements

* Better UI animations
* Pagination
* Server-side auth validation
* Deployment optimizations

---

##  Author

**Saurav Jha**

---

##  License

This project is for assignment purposes.
