# Blog Management App

A full-stack blog management system where authenticated users can create, edit, delete, and view blog posts with rich text editing.

## Features

- **User Authentication**: JWT-based register/login/logout
- **Blog Management**: Create, edit, delete posts (owner only)
- **Rich Text Editor**: React Quill for blog content
- **Public Access**: View all posts without login
- **State Management**: Context API for auth and data

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, CORS
- **Frontend**: Next.js 14 (App Router), React 19, TypeScript, Tailwind CSS, React Quill, Axios
- **Database**: MongoDB (local or cloud)

## Architecture

### Backend Structure

```
backend/
├── models/
│   ├── User.js      # User schema (name, email, password)
│   └── Post.js      # Post schema (title, content, authorId)
├── routes/
│   ├── auth.js      # Authentication routes
│   └── posts.js     # Blog CRUD routes
├── middleware/
│   └── auth.js      # JWT authentication middleware
├── server.js        # Main server file
├── package.json
└── .env             # Environment variables
```

### Frontend Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx     # Root layout with auth provider
│   │   ├── page.tsx       # Blog listing
│   │   ├── login/         # Login page
│   │   ├── register/      # Register page
│   │   ├── create/        # Create post page
│   │   ├── post/[id]/     # Post detail page
│   │   └── edit/[id]/     # Edit post page
│   ├── components/
│   │   └── Header.tsx     # Navigation header
│   └── context/
│       └── AuthContext.tsx # Auth state management
├── package.json
└── tailwind.config.ts
```

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd blog-management-app
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   # Create .env file with:
   # MONGO_URI=mongodb://localhost:27017/blog
   # JWT_SECRET=your_secret_key
   npm run dev
   ```

3. **Frontend Setup**

   ```bash
   cd ../frontend
   npm install --legacy-peer-deps
   npm run dev
   ```

4. **Database**
   - Ensure MongoDB is running locally, or update MONGO_URI for cloud DB

### Environment Variables

Create `backend/.env`:

```
MONGO_URI=mongodb://localhost:27017/blog
JWT_SECRET=supersecretkey1234567890abcdef
```

## API Documentation

### Authentication Endpoints

- **POST /auth/register**

  - Body: `{ "name": "string", "email": "string", "password": "string" }`
  - Response: `{ "message": "User created" }`

- **POST /auth/login**
  - Body: `{ "email": "string", "password": "string" }`
  - Response: `{ "token": "string", "user": { "id": "string", "name": "string", "email": "string" } }`

### Blog Endpoints

- **GET /posts**

  - Public endpoint to get all posts
  - Response: Array of posts with author info

- **GET /posts/:id**

  - Public endpoint to get single post
  - Response: Post object with author info

- **POST /posts** (Requires Auth)

  - Body: `{ "title": "string", "content": "string" }`
  - Headers: `Authorization: Bearer <token>`
  - Response: Created post object

- **PUT /posts/:id** (Requires Auth, Owner Only)

  - Body: `{ "title": "string", "content": "string" }`
  - Headers: `Authorization: Bearer <token>`
  - Response: Updated post object

- **DELETE /posts/:id** (Requires Auth, Owner Only)
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ "message": "Post deleted" }`

## Usage

1. **Register**: Create a new account
2. **Login**: Authenticate to access protected features
3. **View Posts**: Browse all public blog posts
4. **Create Post**: Use rich text editor to write new posts
5. **Edit/Delete**: Manage your own posts only

## Testing with cURL

### Register User

```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Posts

```bash
curl http://localhost:5000/posts
```

### Create Post (replace TOKEN with actual JWT)

```bash
curl -X POST http://localhost:5000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"My First Post","content":"<p>Hello World!</p>"}'
```

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repo to Vercel
3. Deploy (build command: `npm run build`, output dir: `.next`)

### Backend (Render)

1. Create Render account
2. Connect GitHub repo
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

Update frontend API calls to use deployed backend URL.
