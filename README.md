# AELC Machavaram Connect

A modern, clean, mobile-friendly church community application for AELC Machavaram.

## Features

- Church announcements
- Bible quizzes
- Upcoming events
- Member updates
- JWT-ready authentication structure
- React frontend and Express/MongoDB backend

## Project Structure

```text
client/   React app with React Router, Axios, and Context API
server/   Node.js, Express.js, MongoDB, and JWT API
```

## Quick Start

```bash
npm run install:all
npm run dev
```

Create `server/.env` from `server/.env.example` before starting the backend.

## Admin Accounts

Public registration creates member accounts only. Create or update an admin account from the backend with:

```bash
npm run create:admin --prefix server -- "Admin Name" admin@example.com password123
```

Admins can manage home page content, announcements, events, quizzes, notifications, members, and analytics from `/admin`.

## Production

```bash
npm run build
npm start
```
