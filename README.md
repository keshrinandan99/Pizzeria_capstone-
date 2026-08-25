# Pizzeria

Full-stack pizza ordering application.

[Demo Video](https://drive.google.com/file/d/15RVmwm7agUGsQzSva1iGWh5PLnRjmK24/view?usp=sharing)

<video controls src="pizzeria.webm" title="Title"></video>
## Tech Stack

- **Backend**: Express.js, MongoDB (Mongoose)
- **Frontend**: React, Vite, Tailwind CSS

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev
```
Server runs on `http://localhost:5000`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173`

## API Endpoints

- `GET /api/products` - Menu items
- `GET /api/ingredients` - Pizza toppings/sizes
- `POST /api/orders` - Place order