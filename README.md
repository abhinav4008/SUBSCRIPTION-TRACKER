# Subscription Tracker Starter

A full-stack MERN subscription tracker starter app with JWT cookie authentication, protected subscription routes, and a React + Vite frontend.

## Stack

- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, cookie-parser, CORS
- Frontend: React, Vite, TailwindCSS, React Router, Axios

## Project Structure

```text
subscriptionTracker/
  client/
  server/
```

## Install

From the project root:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Environment

The server works with sensible development defaults. If you want to override them, copy `server/.env.example` to `server/.env`.

Default values:

- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/subscription-tracker`
- `JWT_SECRET=dev_jwt_secret_change_me`
- `CLIENT_URL=http://localhost:5173`

## Run

Run both apps from the root:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

## App URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Subscriptions

- `POST /api/subscriptions`
- `GET /api/subscriptions`
- `DELETE /api/subscriptions/:id`

All subscription routes require the auth cookie.
