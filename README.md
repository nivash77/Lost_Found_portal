# 📦 Lost & Found Portal

A full-stack Lost & Found Management System that allows students, citizens, and admins to report lost/found items, claim items, receive notifications, and manage locations.

Built with:

* Backend: Node.js, Express, MongoDB (Mongoose), JWT Authentication
* Frontend: React + Tailwind (planned)
* Cloud Storage: ImgBB for photo uploads
* Other Tools: Nodemailer, Google Maps API

---

## ✨ Features

### 👤 Users

* Register & login (JWT auth)
* Roles: **Student**, **Citizen**, **Admin**
* Report lost/found items with photo & location
* Claim found items
* Receive real-time notifications

### 🛠 Admins

* Manage all items
* Approve/reject claims
* Manage users & notifications

---

## 🗂 Project Structure

```
Lost_Found_portal/
├── backend/                  # Backend API (Node.js + Express + MongoDB)
│   ├── src/
│   │   ├── config/           # DB & configs
│   │   │   ├── db.js
│   │   │   └── keys.js
│   │   ├── models/           # Mongoose schemas
│   │   │   ├── User.js
│   │   │   ├── Item.js
│   │   │   ├── Location.js
│   │   │   ├── Notification.js
│   │   │   └── Claim.js
│   │   ├── routes/           # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── itemRoutes.js
│   │   │   ├── claimRoutes.js
│   │   │   ├── notificationRoutes.js
│   │   │   └── locationRoutes.js
│   │   ├── controllers/      # Business logic
│   │   │   ├── authController.js
│   │   │   ├── itemController.js
│   │   │   ├── claimController.js
│   │   │   └── notificationController.js
|   |   |   ├── sendEmaiController.js
│   │   │   ├── sendEmailForClaim.js
│   │   │   ├── errorHandle.js
│   │   │   ├── locationController.js
│   │   ├── middleware/       # Auth & error handling
│   │   │   ├── authMiddleware.js
│   │   ├── utils/            # Helpers
│   │   │   └── generateToken.js
│   │   ├── app.js            # Express app setup
│   │   └── index.js          # Server entry point
│   ├── package.json
├── frontend/                 # (Planned) React frontend
│   └── ...
├── README.md                 # This file
```

---

 Backend is testing the routes and api using postman is pending

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/Lost_Found_portal.git
cd Lost_Found_portal
```

### 2️⃣ Backend setup

```bash
cd backend
npm install
```

### 3️⃣ keys



```keys
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
IMGBB_API_KEY=your_imgbb_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 4️⃣ Run backend server

```bash
node index.js
```

Server will run at:
👉 `http://localhost:portnumber`

---

## 📡 API Endpoints

### Auth

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

### Items

* `POST /api/items` → Report lost/found item
* `GET /api/items` → List all items

### Claims

* `POST /api/claims` → Claim an item
* `GET /api/claims` → Get claims (admin → all, user → own)
* `PUT /api/claims/:id/status` → Approve/reject claim (admin)

### Notifications

* `POST /api/notifications` → Add notification
* `GET /api/notifications` → Get user notifications

### Locations

* `POST /api/locations` → Add location
* `GET /api/locations` → Get all locations

---

## 🌐 Cloud Integrations

* ImgBB → Used for free image hosting (store photos of lost/found items)
* Google Maps API → Used for marking/reporting item locations

---

## 👨‍💻 Development

### Branching strategy

* `main` → production
* `backend` → API development
* `frontend` → UI development

Push specific branches:

```bash
git push origin backend
git push origin frontend
```

Merge into main (admin only):

```bash
git checkout main
git merge backend
git push origin main
```

---

