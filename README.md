# TradStocX 

**TradStocX** is a full-stack stock trading platform inspired by Zerodha, developed using the MERN stack. It replicates the core interface and experience of an online stock trading application, featuring a landing page, interactive trading dashboard, stock watchlist, holdings, and backend API integration.
---

## Live Demo

Explore the deployed application:

| Component | Live Demo |
|---|---|
| Landing Page (User View) | [Visit Website](https://tradstocx-userview.onrender.com) |
| Trading Dashboard | [Open Dashboard](https://tradstocx-overview.onrender.com) |
| Backend Server | [View Backend](https://tradstocx.onrender.com) |

---

## Features

### Landing Page
- Clean and modern user interface.
- Navigation sections including Signup, About, Products, Pricing, and Support.

### Trading Dashboard
- Stock search functionality.
- Display of stock prices and percentage changes.
- Equity balance overview.
- Buy and Sell interface.

### Backend
- Node.js and Express.js server.
- REST API endpoints.
- MongoDB database connectivity.
- Mongoose for database operations.
- Order management API.

---

## Screenshots

### Landing Page

![TradStocX Landing Page](images/landing-page.png)

### Backend Server

![Backend Server](images/backend.png)

### Trading Dashboard

![TradstocX Trading Dashboard](images/dashboard.png)

---

## Tech Stack

| Technology | 
|---|
| React.js |
| JavaScript | 
| HTML5 |
| CSS3 | 
| Node.js | 
| Express.js | 
| MongoDB | 
| Mongoose | 
| Render |

---

## Project Structure

The project is organized into three independent folders within a single GitHub repository.

```text
zerodha-clone/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── dashboard/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── schemas/
│   ├── package.json
│   └── server.js
│
├── screenshots/
│   ├── landing-page.png
│   ├── backend.png
│   └── dashboard.png
│
└── README.md
```

---

## Installation & Setup

Follow these instructions to run the project locally.

### Clone the Repository

```bash
git clone git clone https://github.com/scrpoglow/Zerodha-Clone.git
```

Navigate to the project directory:

```bash
cd zerodha-clone
```

### Install Dependencies

Install dependencies separately for each folder.

**Frontend:**

```bash
cd frontend
npm install
```

**Dashboard:**

```bash
cd ../dashboard
npm install
```

**Backend:**

```bash
cd ../backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=your_port_connection
MONGO_URL=your_mongodb_connection_string
```

### Step 4: Run the Application

Open three separate terminals.

**Terminal 1 – Frontend**

```bash
cd frontend
npm start
```

**Terminal 2 – Dashboard**

```bash
cd dashboard
npm start
```

**Terminal 3 – Backend**

```bash
cd backend
npm start
```

---

## Disclaimer

This project is developed strictly for educational and demonstration purposes. It is inspired by Zerodha's trading platform and is not affiliated with or endorsed by Zerodha.
This application does not provide actual stock trading, investment services, or financial advice.

---

## 👨‍💻 Author

**Madhura**

- GitHub: [https://github.com/scrpoglow](https://github.com/scrpoglow)
