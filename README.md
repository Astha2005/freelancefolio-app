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

## Deploy to Netlify and Render

The repository includes `netlify.toml` and `render.yaml` for the frontend and API.

1. Create a MongoDB Atlas database and copy its connection string.
2. Deploy the API on Render using the repository's `render.yaml` Blueprint. Set `MONGODB_URI` to the Atlas connection string and `CLIENT_URL` to the Netlify site URL. Render generates `JWT_SECRET`.
3. Import the same repository into Netlify. The Netlify configuration builds the app from `frontend`.
4. In Netlify, set `VITE_API_URL` to the Render API URL followed by `/api` (for example, `https://freelancefolio-api.onrender.com/api`), then redeploy.
5. In Render, set `CLIENT_URL` to the Netlify site origin (for example, `https://your-site.netlify.app`) and redeploy the API.

Keep these values in the hosting providers' environment settings; do not commit `.env` files or production secrets. The API's uploaded files use local disk storage, so files uploaded to a free Render instance are not guaranteed to persist across restarts or redeploys.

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
