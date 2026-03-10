# CMS Publishing API

A **containerized backend Content Management System (CMS)** built with Node.js that allows authors to create, manage, schedule, and publish posts. The system supports authentication, role-based access, post versioning, scheduled publishing using background workers, and a public API for reading published content.

This project demonstrates **modern backend architecture used in real-world applications**.

---

# Project Overview

The CMS Publishing API allows:

- Authors to create and manage posts
- Automatic publishing of scheduled posts
- Tracking post revisions
- Public access to published content
- Containerized deployment using Docker

The system uses a **background job queue** to handle scheduled publishing asynchronously.

---

# Tech Stack

Backend Framework  
- Node.js  
- Express.js  

Database  
- PostgreSQL  

ORM  
- Prisma ORM  

Queue System  
- Redis  
- BullMQ  

Containerization  
- Docker  
- Docker Compose  

Authentication  
- JWT (JSON Web Token)

---

# System Architecture
Client
|
v
Express API (Node.js)
|
v
Prisma ORM
|
v
PostgreSQL Database
|
v
Redis Queue
|
v
BullMQ Worker
|
v
Scheduled Post Publishing


---

# Features

### Authentication System
- User registration
- User login
- JWT authentication

### Role-Based Access
Two roles are supported:
- **Author** – Create and manage posts
- **Public User** – Read published posts

### Post Management
Authors can:
- Create posts
- Update posts
- Delete posts
- Retrieve posts

### Slug Generation
Automatically generates SEO-friendly URLs.

Example:
Title: My First Post
Slug: my-first-post


### Post Revision System
Every time a post is updated:
- The previous version is saved in the **PostRevision** table.
- Authors can view revision history.
- Authors can restore older versions.

### Scheduled Publishing
Authors can schedule posts to be published at a future time.

### Background Worker
A worker service listens to the job queue and publishes posts automatically.

### Public Content API
Public users can view:
- Published posts
- Paginated results
- Search results

---

# Project Setup

## 1 Clone Repository

```bash
git clone <your-repository-url>
cd cms-publishing-api

2 Install Dependencies
npm install

4 Run Project Using Docker

Start all services:

docker compose up --build

Services started:

API Server

PostgreSQL Database

Redis Server

5 Run Background Worker

Open another terminal and run:

docker exec -it cms_api node src/workers/publishWorker.js

The worker will process scheduled publishing jobs.

API Base URL
http://localhost:5000
API Endpoints
Root Endpoint

Check if server is running.

GET /

Response:

{
 "message": "CMS Publishing API Running"
}
Authentication APIs
Register User
POST /auth/register

Example Body:

{
 "username": "prasad",
 "email": "prasad@example.com",
 "password": "123456"
}
Login User
POST /auth/login

Example Body:

{
 "email": "prasad@example.com",
 "password": "123456"
}

Response:

{
 "token": "JWT_TOKEN"
}

Use this token for protected routes.

Post Management APIs

Authorization Header Required:

Authorization: Bearer JWT_TOKEN
Create Post
POST /posts

Body:

{
 "title": "My First Post",
 "content": "This is the content of my first post"
}
Get All Posts
GET /posts
Get Post by ID
GET /posts/:id

Example:

GET /posts/1
Update Post
PUT /posts/:id

Example:

PUT /posts/1

Body:

{
 "title": "Updated Post",
 "content": "Updated content"
}
Delete Post
DELETE /posts/:id

Example:

DELETE /posts/1
Post Revision APIs
Get Revision History
GET /posts/:id/revisions

Example:

GET /posts/1/revisions
Restore Revision
POST /posts/restore/:revisionId

Example:

POST /posts/restore/1
Scheduled Publishing API
Schedule Post
POST /posts/schedule/:id

Example:

POST /posts/schedule/1

Body:

{
 "scheduledFor": "2026-03-11T10:00:00Z"
}

The job will be added to the queue and processed by the worker.

Public APIs

These APIs are accessible without authentication.

Get Published Posts
GET /public/posts

Pagination Example:

GET /public/posts?page=1&limit=5
Search Posts
GET /public/search?q=keyword

Example:

GET /public/search?q=node
Database Schema

Main tables:

User

Post

PostRevision

Relationships:

One user can create multiple posts

Each post can have multiple revisions

Testing the Project

Recommended tool:

Postman

Test order:

1 Register user
2 Login user
3 Create post
4 Update post (creates revision)
5 Check revision history
6 Restore revision
7 Schedule post
8 Run worker
9 Check public API
```
