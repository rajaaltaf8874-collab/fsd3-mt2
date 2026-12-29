# Campus Lost and Found Portal

A web-based application that helps students report, search, and manage lost and found items within the campus.

## Technologies Used

### Frontend

- React.js
- Vite
- CSS
- React Router DOM
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Features

- Dashboard with item statistics.
- Report Lost or Found items.
- Browse all reported items.
- Search items by name.
- Filter items by type and category.
- View complete item details.
- Update item status to Claimed or Returned.
- Delete reported items.

## Project Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rajaaltaf8874-collab/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| POST   | `/api/items`     | Create an item           |
| GET    | `/api/items`     | Get all items            |
| GET    | `/api/items/:id` | Get item details         |
| PUT    | `/api/items/:id` | Update item              |
| DELETE | `/api/items/:id` | Delete item              |
| GET    | `/api/dashboard` | Get dashboard statistics |

## Database

- Database: CampusLostFoundDB
- Collection: items
- Database: MongoDB

## Author

**Altaf Raja**

**Roll Number:** 2500320100155
