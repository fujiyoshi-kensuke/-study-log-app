# Study Log App

## Overview

Study Log App is a web application for managing study records. Users can create, read, update, and delete study logs. This project uses a frontend, a backend, and a database.

![Study Log App Screenshot](images/study-list-page.png)

## Features

- Create new study logs
- View all study logs
- Search study logs by keyword
- Edit existing study logs
- Delete study logs

## Tech Stack

- React
- TypeScript
- Vite
- Express
- PostgreSQL
- Neon
- React Router
- Node.js

## Setup

1. Clone this repository.
2. Install dependencies in both `frontend` and `backend`.
3. Create a PostgreSQL database (e.g. Neon).
4. Set `DATABASE_URL` in `backend/.env`.
5. Run the backend server.
6. Run the frontend server.

## Environment Variables

Create a `backend/.env` file and set the following variable:

- `DATABASE_URL`

## Future Improvements

- Improve the UI design
- Add better validation for edit forms
- Add user feedback messages for successful actions
- Refactor the frontend components

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: Neon

## Demo

- Frontend: https://study-log-app-sandy.vercel.app/
- Backend API: https://study-log-app-backend.onrender.com