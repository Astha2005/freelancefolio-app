# FreelanceFolio Project Guide

This guide explains what FreelanceFolio does, how to run and use it, which technologies it uses, what a faculty reviewer may ask, and how to approach common change requests.

## 1. Project at a glance

FreelanceFolio is a web application for creating and sharing a professional freelancer portfolio. A user can create an account, enter profile and project details, choose a visual design, and publish a public portfolio link.

The application has two main parts:

- **Frontend:** React single-page application in `frontend/`.
- **Backend:** Express REST API in `backend/`, connected to MongoDB.

The gallery also includes four fictional demo portfolios. They are static sample data and are not user accounts or MongoDB records.

## 2. Technology used

| Area | Technology | Purpose |
|---|---|---|
| Frontend | React 19 | Builds the interactive user interface from components. |
| Frontend build/dev server | Vite | Runs the local frontend and creates the production build. |
| Client-side navigation | React Router | Maps browser paths to screens without full-page navigation. |
| HTTP requests | Axios | Sends frontend requests to the backend API and attaches the saved login token. |
| Icons | Lucide React | Provides interface icons. |
| Backend | Node.js and Express 5 | Runs the HTTP API and middleware. |
| Database | MongoDB with Mongoose | Stores user, portfolio, and project records. |
| Authentication | bcryptjs and JSON Web Tokens | Hashes passwords and issues signed login tokens. |
| Uploads | Multer | Accepts profile and project images. |
| Server middleware | Helmet, CORS, Morgan, dotenv | Security headers, cross-origin configuration, request logging, and environment configuration. |

The root `package.json` uses `concurrently` to run the frontend and backend development commands together.

## 3. How to run the project

The workspace already contains installed dependencies. Do not run an install command if the project starts successfully. On a new computer, dependencies must be installed before these commands will work.

### Prerequisites

- Node.js and npm.
- MongoDB running locally, or a MongoDB Atlas connection string.
- Backend environment values configured in `backend/.env`.

The expected environment variable names are shown in `backend/.env.example`: `PORT`, `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL`. Keep the actual `.env` private; never include its secret values in a presentation or commit.

If `backend/.env` does not exist, copy the example file and set the values. In PowerShell, from the project root:

```powershell
Copy-Item backend\.env.example backend\.env
```

Skip that copy if `backend/.env` already exists, so you do not overwrite local configuration.

### Start both applications

From the project root in PowerShell:

```powershell
npm.cmd run dev
```

This starts the API on port `5000` and the Vite frontend on port `5173`. Open:

```text
http://localhost:5173
```

The frontend's Vite configuration proxies `/api` requests to `http://localhost:5000`. The backend must be able to connect to MongoDB before it starts listening.

Check the API health route at `http://localhost:5000/api/health`; a healthy server responds with `{"status":"ok"}`.

### Other useful commands

```powershell
npm.cmd run build
npm.cmd start
npm.cmd test --prefix backend
```

- `npm.cmd run build` builds the frontend into `frontend/dist`.
- `npm.cmd start` starts only the backend.
- `npm.cmd test --prefix backend` runs Node's built-in test runner. At the time this guide was written, the command completed but discovered **zero tests**; do not describe that as a passing test suite.

The frontend build was verified in this workspace. The demo profile photos use remote Unsplash URLs, so those images need an internet connection.

## 4. How to use the application

### Visitor and demo experience

1. Open the home page.
2. Visit **Explore portfolios** or open `/demo-portfolios` to browse the fictional examples.
3. Open an example to see a rendered portfolio.
4. Visit `/templates` to browse, search, filter, and preview the three gallery designs: Minimal Developer, Full Stack Developer, and Creative Designer. A visitor can preview designs but must sign in to apply one.

### Create and publish a portfolio

1. Select **Get started** or open `/auth`.
2. Choose account creation, enter a name, email, and password of at least eight characters.
3. Sign in. Registration creates the user and an initial private portfolio.
4. From the dashboard, open **Profile** and add a public username, headline, biography, location, profile image, skills, education, experience, contact details, and social links. The profile image is added with the upload control beside Location; select a JPG, PNG, or WebP file up to 5 MB, then save changes. There is no longer a manual profile image URL field.
5. Open **Projects** to add work samples. Add a title and description, and optionally technologies, image, live URL, and GitHub URL. Projects can be edited or deleted later.
6. Open **Templates**, preview a design, and apply it.
7. Return to the dashboard and select **Publish portfolio**.
8. Use the dashboard's public URL, `/u/<username>`, to view and share the published portfolio. Use **Unpublish** to make it private again.

The settings screen supports password changes and account deletion. Account deletion asks for the current password and removes the account, portfolio, and projects.

## 5. Main screens and routes

| Browser path | Purpose |
|---|---|
| `/` | Landing page. |
| `/auth` | Registration and login. |
| `/dashboard` | Profile completion, project summary, publish status, and public link. |
| `/profile` | Edit portfolio profile information. |
| `/projects` | Create, update, and delete project entries. |
| `/templates` | Browse, preview, filter, and apply portfolio designs. |
| `/settings` | Change password or delete account. |
| `/demo-portfolios` | Browse four static fictional demos. |
| `/demo/:username` | View one fictional demo. |
| `/u/:username` | View a published member portfolio. |

## 6. API and data

All API routes are under `/api`. Routes marked **protected** require a valid bearer token.

| Endpoint | Access | Purpose |
|---|---|---|
| `GET /api/health` | Public | API health check. |
| `POST /api/auth/register` | Public | Create an account and initial portfolio. |
| `POST /api/auth/login` | Public | Authenticate and return a token. |
| `GET /api/auth/me` | Protected | Return the current user. |
| `GET /api/profile` | Protected | Read profile and portfolio information. |
| `PUT /api/profile` | Protected | Update allowed profile fields. |
| `GET /api/projects` | Protected | List the signed-in user's projects. |
| `POST /api/projects` | Protected | Create a project. |
| `GET /api/projects/:id` | Protected | Read one owned project. |
| `PUT /api/projects/:id` | Protected | Update one owned project. |
| `DELETE /api/projects/:id` | Protected | Delete one owned project. |
| `GET /api/portfolio/me` | Protected | Read the current user's portfolio and projects. |
| `PUT /api/portfolio/me` | Protected | Update portfolio settings, including design and publish state. |
| `GET /api/portfolio/:username` | Public | Read a portfolio only when it is published. |
| `POST /api/uploads` | Protected | Upload one JPG, PNG, or WebP image up to 5 MB. |
| `PUT /api/account/password` | Protected | Change the password after checking the current password. |
| `DELETE /api/account` | Protected | Delete the account and its portfolio data after password confirmation. |

The main MongoDB collections are:

- **User:** name, unique email, password hash, and timestamps.
- **Portfolio:** owner, unique public username, profile sections, theme, selected template, publish state, and timestamps.
- **Project:** owner, title, description, technology tags, image and project links, and timestamps.

Passwords are hashed with bcryptjs. The API signs a JWT that expires after seven days; the browser stores it in local storage and Axios sends it as `Authorization: Bearer <token>`. Protected API routes verify the token before returning or changing the user's records.

## 7. Where to make changes

| Change area | Main files to inspect |
|---|---|
| Browser routes and authentication redirects | `frontend/src/App.jsx` |
| API client and token header | `frontend/src/api.js` |
| Page interactions and forms | `frontend/src/pages/` |
| Shared portfolio rendering | `frontend/src/components/PortfolioView.jsx` |
| Shared navigation and branding | `frontend/src/components/AppShell.jsx`, `frontend/src/components/Logo.jsx` |
| Visual styles and responsive layouts | `frontend/src/styles.css` |
| Demo examples | `frontend/src/data/demoPortfolios.js` |
| Template gallery metadata | `frontend/src/data/portfolioTemplates.js` |
| API startup, middleware, and route mounting | `backend/src/server.js` |
| API endpoints | `backend/src/routes/` |
| MongoDB fields and validation | `backend/src/models/` |
| Login token verification | `backend/src/middleware/auth.js` |
| Local development proxy | `frontend/vite.config.js` |
| Dependency scripts and packages | Root, frontend, and backend `package.json` files |

## 8. Questions faculty may ask

Use these as practice prompts. Explain the implementation in your own words and, when possible, show the relevant screen or source file.

1. **What problem does the project solve?**  
   It gives freelancers a place to maintain a profile and work samples, choose a layout, and publish a shareable portfolio without manually building a website.

2. **What does MERN mean, and where is it used?**  
   MongoDB stores the data, Express and Node.js implement the API, and React builds the browser interface.

3. **How does registration work?**  
   The frontend sends the registration form to `/api/auth/register`. The server validates required fields, hashes the password, creates a user and initial portfolio, then returns a JWT and user details.

4. **Why hash passwords?**  
   The database should not store a user's original password. bcryptjs stores a one-way password hash, which the server compares at login.

5. **How does login remain active after refresh?**  
   The browser stores the JWT in local storage. On startup, the app requests `/api/auth/me`; the Axios interceptor attaches the token to API calls.

6. **How are private routes protected?**  
   The backend `auth` middleware verifies the bearer token. The frontend also redirects unauthenticated users away from account pages, but backend checks are the security boundary.

7. **How does a portfolio become public?**  
   The owner changes the `published` value through the protected portfolio endpoint. The public endpoint returns data only for a matching portfolio whose `published` value is true.

8. **How are projects connected to users?**  
   Each project stores a `userId`. Protected queries include the authenticated user's ID so one user cannot manage another user's project through those routes.

9. **What is Mongoose used for?**  
   It defines document schemas, field rules, defaults, and indexes, and provides the application interface to MongoDB.

10. **How are images uploaded?**  
    The profile and project forms send multipart form data to the protected upload endpoint. Multer accepts JPG, PNG, and WebP files up to 5 MB and stores them under the backend uploads directory. On the Profile screen, the user selects a file instead of entering an image URL; after upload, the returned URL is saved with the profile when **Save changes** is clicked.

11. **Are the demo portfolios real accounts?**  
    No. They are fictional examples stored in frontend static data. Member portfolios and projects are stored in MongoDB.

12. **What testing is currently present?**  
    The backend `test` script uses Node's built-in test runner, but currently discovers zero tests. The frontend production build has been verified; that is a build check, not a feature test.

13. **What are important dependencies or limitations?**  
    The backend needs a reachable MongoDB instance and valid environment settings. Demo images are hosted remotely. Uploaded images are stored on the backend's local filesystem, which would need a persistent/shared storage solution for many production hosting setups.

14. **How would you explain an error during a demo?**  
    Check that MongoDB is available, `backend/.env` has the required values, the backend is listening on port 5000, and the frontend is using the expected API URL. Then check the browser console and backend terminal for the actual error.

## 9. Common faculty change requests and implementation approach

### Add a new profile field (for example, certifications)

1. Add the field to the Portfolio schema in `backend/src/models/Portfolio.js`.
2. Add the field to the permitted update list in `backend/src/routes/profile.js`.
3. Add an editable input and state handling in `frontend/src/pages/Profile.jsx`.
4. Include the value in the save request and render it in `frontend/src/components/PortfolioView.jsx`.
5. Verify the field survives save, reload, and the public portfolio view.

For array fields, follow existing patterns such as `skills`, `education`, or `experience`.

### Add a new project property (for example, a project category)

1. Add the property and validation to `backend/src/models/Project.js`.
2. Add form state/input and payload handling in `frontend/src/pages/Projects.jsx`.
3. Display it in the project cards and, if appropriate, the public portfolio renderer.
4. Test creating, editing, reading, and deleting projects after the change.

### Add a portfolio template

1. Add its ID, name, category, description, colors, and shape in `frontend/src/data/portfolioTemplates.js`.
2. Add the ID to the template enum in `backend/src/models/Portfolio.js`.
3. Implement its presentation in `frontend/src/components/PortfolioView.jsx` and add the needed responsive styles in `frontend/src/styles.css`.
4. Preview it in desktop and mobile modes; then apply it, reload, and confirm the choice persists.

The current gallery offers three templates: Minimal Developer, Full Stack Developer, and Creative Designer. Older saved portfolio template IDs are still supported by the portfolio renderer, so this gallery reduction does not change how those existing portfolios render. When adding another template, keep its frontend ID and backend enum value consistent.

### Add a new page or browser route

1. Create the page under `frontend/src/pages/`.
2. Add its route in `frontend/src/App.jsx`.
3. Add a navigation link where users should find it.
4. Decide whether it is public or requires a signed-in user and apply the existing route pattern.
5. If it needs data, add or reuse an API endpoint and show loading, error, and success states.

### Add an API endpoint

1. Put the handler in the appropriate file under `backend/src/routes/`, or add a new router and mount it in `backend/src/server.js`.
2. Apply the `auth` middleware to user-specific operations.
3. Validate request data and scope database reads/updates to the authenticated user's ID.
4. Use the existing Mongoose model or add/update a schema in `backend/src/models/`.
5. Call the endpoint from the frontend through `frontend/src/api.js` and handle failures visibly.
6. Exercise success, invalid input, unauthenticated access, and not-found cases.

### Change colors, typography, or responsive layout

Start with `frontend/src/styles.css`. Reuse existing CSS classes and verify the landing page, dashboard, editor, template gallery, and public portfolio at desktop and mobile widths. Avoid changing only one viewport if the component is shared.

### Add a test for a change

The backend has a `node --test` script but no tests currently exist. A backend test can be added as a `*.test.js` file under `backend/` and run with:

```powershell
npm.cmd test --prefix backend
```

For a frontend change, at minimum run `npm.cmd run build` and manually verify the affected user flow. A successful build confirms bundling, not correctness of every interaction.

## 10. Good change workflow

1. Confirm the requested behavior and identify the page, API route, and data model it touches.
2. Trace the existing flow before editing; reuse its form, API, validation, and styling patterns.
3. Update all layers that own the data: UI, API validation, database schema, and public rendering as applicable.
4. Keep credentials in environment variables; never hard-code secrets.
5. Run the smallest relevant verification, then check the complete user flow manually.
6. For a live demo, use fictional sample data and avoid showing real passwords, tokens, or private environment values.
