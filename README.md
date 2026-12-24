# Coworking Hub Manager

Project for the Internet Applications Programming course (ETF Belgrade): a web application for finding, booking and managing coworking spaces.

## Features

The application has three roles. New accounts wait for administrator approval.

- **Member:** search spaces, view details and availability calendars, make reservations, rate and comment, edit profile.
- **Manager:** add spaces (open space, offices, conference rooms), review and confirm reservations, record no-shows, use the calendar, generate reports.
- **Administrator:** manage users, approve spaces, view statistics.

After a number of no-shows (penalties), set per space, a member can no longer book that space.

The user interface is in Serbian.

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | Angular 20, Chart.js, jsPDF |
| Backend | Node.js, Express 5, TypeScript, Mongoose, JWT, bcrypt, Multer |
| Database | MongoDB |

## Structure

```
backend_Node/backend_Node/   REST API (port 4000)
frontend/frontend/           Angular application
package.json                 image upload dependency (Multer)
```

## Running it

Requires Node.js (20.19 or newer) and MongoDB on `127.0.0.1:27017`.

Install dependencies (from the repository root):

```bash
npm install
npm install --prefix backend_Node/backend_Node
npm install --prefix frontend/frontend
```

Backend:

```bash
cd backend_Node/backend_Node
npm run build
npm start
```

Frontend (in a second terminal):

```bash
cd frontend/frontend
npm start
```

The application runs at `http://localhost:4200`.

## Database and the first administrator

The database is called `coworkinghub` and starts empty. Its collections are `korisnici` (users), `prostori` (spaces), `rezervacije` (reservations), `recenzije` (reviews) and `penali` (penalties).

The first administrator has to be set up by hand: register an account, then set `role: "admin"` and `status: "active"` on it in the `korisnici` collection. Administrators log in at `/loginAdmin`.

## Configuration

`JWT_SECRET` is read from the environment. If it is not set, a development default is used, so set it before any public deployment.
