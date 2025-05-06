# 🍔 Burger Shop Website (Portfolio Project)

This is a full-stack web application for a fictional Burger Shop, built as a portfolio project. While the shop doesn't exist, the site simulates a complete customer experience, from browsing burgers to customizing ingredients and placing orders.

---

## 🔎 Website Overview

Users can:

- View a list of available burgers.
- Customize ingredients (add/remove items).
- Place an order for their personalized burger(s).

---

## 📁 Folder Structure

```
.
├── client   # Frontend (ReactJS + NextJS)
└── server   # Backend (ExpressJS)

```

---

## 🔧 Tech Stack

### Frontend (`/client`)
- [ReactJS](https://reactjs.org/)
- [NextJS](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Styling_CSS] (TBA)

### Backend (`/server`)
- [NodeJS](https://nodejs.org/)
- [ExpressJS](https://expressjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [MySQL](TBA)

---

## 📦 Getting Started

### Prerequisites
- Node.js (v22.14.0+ recommended)
- npm (11.1.0+ recommended)
- MySQL (8.0.36+ recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/Lucasjbs/Burger-Shop-Website.git

```
### 2. Backend Setup

```bash
cd server
npm install
npm run build
npm run migration
npm run dev

```
- Starts the ExpressJS server

- Listens on default port http://localhost:8080/

- Handles data and logic for burgers, ingredients and orders

### 2. Frontend Setup

```bash
cd client
npm install
npm run build
npm run dev

```

- Starts the NextJS development server

- Runs on http://localhost:3000 by default

- Connects to the backend to create and manage orders

### 🧪 Features

- Dynamic burger menu

- Ingredient customization UI

- Order management system

- Persistent order history (database integration)

- Type-safe codebase (both frontend and backend)

- Clean and maintainable project built with modern web development practices

### 📸 Demo
- _Add screenshots or a short GIF here if possible._

### 📦 Future Improvements

- Authentication system

- Payment gateway integration

- Admin dashboard for burger inventory

### 👨‍🔧 Contributors

- Lucas Bastos – https://github.com/Lucasjbs

- Alex – https://github.com/Eems316

- Lucas Rahn – https://github.com/ljrahn

- Jordan – https://github.com/Eyup-16

- Ashley – https://github.com/usyhatim
