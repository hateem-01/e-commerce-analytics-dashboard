# E-Commerce Analytics Dashboard

This project is a comprehensive e-commerce analytics dashboard built with Next.js, FastAPI, and PostgreSQL. It provides insights into products, sales, and analytics.

## Getting Started

### Prerequisites

- Node.js
- Python 3.8+
- PostgreSQL

### Frontend

Navigate to the `frontend` directory and run the following commands:

```bash
npm install
npm run dev
```

### Backend

Navigate to the `backend` directory and run the following commands:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

The app will be running on `http://localhost:3000` for the frontend and `http://localhost:8000` for the backend.

## Deployment

- The frontend is configured for deployment with Vercel.
- The backend is containerized with Docker, suitable for Railway deployment.
