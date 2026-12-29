# Campus Lost and Found Portal

A web-based Campus Lost and Found Portal that helps students report lost or found items on campus. Students can submit item reports, browse reported items, view item details, and update the status of items.

## Live Demo

**Live Website:** https://fsd3-mt2-zf7s.onrender.com

**GitHub Repository:** https://github.com/rajaaltaf8874-collab/fsd3-mt2

## Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- CSS
- Fetch API
- React Router DOM

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Deployment

- Render
- MongoDB Atlas
- GitHub

## Features

- Report Lost or Found Items.
- View All Reported Items.
- View Complete Item Details.
- Search Items by Name.
- Filter Items by Report Type.
- Filter Items by Category.
- Update Item Status to Claimed or Returned.
- Delete Item Reports.
- Dashboard with Item Statistics.

## Project Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── Item.js
│   │
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   │
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Database

**Database Name:** CampusLostFoundDB

**Collection Name:** items

### Item Schema Fields

| Field        | Data Type |
| ------------ | --------- |
| itemName     | String    |
| description  | String    |
| reportType   | String    |
| category     | String    |
| location     | String    |
| reportDate   | Date      |
| studentName  | String    |
| rollNumber   | String    |
| contactEmail | String    |
| status       | String    |

**Report Types:** Lost, Found

**Categories:** Electronics, ID Card, Books, Bags, Accessories, Other

**Status:** Open, Claimed, Returned

## API Endpoints

### Item APIs

| Method | Endpoint         | Description    |
| ------ | ---------------- | -------------- |
| POST   | `/api/items`     | Create Item    |
| GET    | `/api/items`     | Get All Items  |
| GET    | `/api/items/:id` | Get Item by ID |
| PUT    | `/api/items/:id` | Update Item    |
| DELETE | `/api/items/:id` | Delete Item    |

### Dashboard API

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| GET    | `/api/dashboard` | Get Dashboard Statistics |

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/rajaaltaf8874-collab/fsd3-mt2.git
```

### 2. Open Project Folder

```bash
cd fsd3-mt2
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start Backend:

```bash
npm start
```

Backend runs at:

```text
http://localhost:5000
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Deployment

The project is deployed using Render.

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

## Author

**Name:** Altaf Raja

**Roll Number:** 2500320100155

**Course:** B.Tech CSE

**Project:** Campus Lost and Found Portal
