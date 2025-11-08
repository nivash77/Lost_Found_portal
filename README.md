# 📦 Lost & Found Portal

A full-stack Lost & Found Management System that allows students, citizens, and admins to report lost/found items, claim items, receive notifications, and manage locations.

🧰 Tech Stack

Backend: Node.js, Express, MongoDB (Mongoose), JWT Authentication
Frontend: React, Tailwind CSS, Leaflet (OpenStreetMap), Axios
Cloud: ImgBB for image storage
Other Tools: Nodemailer, Google Maps API

---

## ✨ Features

### 👤 Users

* Register & login (JWT auth)
* Roles: **Student**, **Citizen**, **Admin**
* Report lost/found items with photo & location
* Claim found items
* Receive real-time notifications

### 🛠 Admins(future planning)

* Manage all items
* Approve/reject claims
* Manage users & notifications(some more features)

---

## 🗂 Project Structure

```
Lost_Found_portal/
├── backend/                   # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
│
├── frontend/                  # React frontend (Vite + Tailwind)
│   ├── public/
│   ├── src/
│   │   ├── api/               # Axios instance setup
│   │   │   └── axiosInstance.js
│   │   ├── assets/            # Static images or icons
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── NotificationBell.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── context/           # Global state & auth context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/             # All main pages
│   │   │   ├── AdminPanel.jsx
│   │   │   ├── Claims.jsx
│   │   │   ├── FoundItemsWithClaim.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ReportLost.jsx
│   │   │   ├── ReportFound.jsx
│   │   │   ├── MapModal.jsx   # Leaflet map for location picker
│   │   │   └── ProfilePage.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── package.json
│   └── README.md              # (Frontend README)
│
├── README.md                  # (This file - full project overview)
└── ...

```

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
| Module    | Method | Endpoint             | Description            |
| --------- | ------ | -------------------- | ---------------------- |
| Auth      | `POST` | `/api/auth/register` | Register user          |
| Auth      | `POST` | `/api/auth/login`    | Login user             |
| Items     | `POST` | `/api/items`         | Report lost/found item |
| Items     | `GET`  | `/api/items`         | Get all items          |
| Claims    | `POST` | `/api/claims`        | Claim found item       |
| Claims    | `GET`  | `/api/claims`        | Get claims             |
| Locations | `POST` | `/api/locations`     | Add location           |
| Locations | `GET`  | `/api/locations`     | Get all locations      |


## 🌐 Cloud Integrations

* ImgBB → Used for free image hosting (store photos of lost/found items)
* Google Maps API → Used for marking/reporting item locations street map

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


---

