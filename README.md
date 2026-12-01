# FreelanceFolio

FreelanceFolio is a responsive MERN application for creating, managing, publishing, and sharing a professional freelancer portfolio.

## Features

- Registration and login with bcrypt password hashing and JWT sessions
- Personalized dashboard with profile completion and publishing status
- Profile, education, experience, skills, contact, and social-link management
- Project create, edit, delete, and public project presentation
- Unique public portfolio URLs and publish/unpublish controls
- 12 responsive portfolio layouts with searchable and category-filtered previews
- Public demo gallery with four fictional, fully-populated example portfolios
- Responsive React interface

## Templates and demos

Browse the template gallery at `/templates` to preview desktop and mobile layouts and apply a design without changing portfolio content. Explore the fictional examples at `/demo-portfolios`; individual demos are available at `/demo/aarav-mehta`, `/demo/kiara-shah`, `/demo/riya-patel`, and `/demo/ananya-desai`. Sample marketing metrics and contact details are illustrative only.

## Run locally

1. Install MongoDB or configure MongoDB Atlas.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and `JWT_SECRET`.
3. Install dependencies:
   - `npm.cmd install`
   - `npm.cmd run install:all`
4. Start both applications:
   - `npm.cmd run dev`
5. Open `http://localhost:5173`.

## Deploy to Render

The root `render.yaml` Blueprint deploys both the API and React frontend.

1. Create a MongoDB Atlas database and copy its connection string.
2. In Render, create a new Blueprint from this repository and select the `main` branch.
3. When prompted, set `MONGODB_URI` to the Atlas connection string. Render generates `JWT_SECRET` and connects the frontend and API URLs automatically.
4. Deploy the Blueprint. Use the `freelancefolio-web` URL for the app; the API is deployed separately as `freelancefolio-api`.

Keep the database connection string in Render's environment settings; do not commit it or any production secrets. The API stores uploaded images on local disk, so images uploaded to a free Render instance are not guaranteed to persist across restarts or redeploys.

The frontend can also be hosted on Netlify using `netlify.toml`. Set `VITE_API_URL` there to the Render API URL; the frontend adds `/api` automatically if it is not included.

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET/PUT /api/profile`
- `GET/POST /api/projects`
- `GET/PUT/DELETE /api/projects/:id`
- `GET/PUT /api/portfolio/me`
- `GET /api/portfolio/:username`

Private endpoints require `Authorization: Bearer <token>`.

## Remaining routes

- `POST /api/uploads` - Upload a JPG, PNG or WebP image, up to 5 MB
- `PUT /api/account/password` - Change the authenticated user's password
- `DELETE /api/account` - Delete the account and its portfolio data

Portfolio customization is stored through `PUT /api/profile` or `PUT /api/portfolio/me` using `template` and `theme` fields.
