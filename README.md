
# Recipe House

A responsive React single-page application for browsing recipes. Users can search recipes by name or category and sort them by preparation time or name.

## Technologies
- React
- Vite
- JavaScript
- CSS
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Pages
- Home
- Login
- Register
- About

## Frontend Setup and Run
1. Open the `client` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local link shown in the terminal.

## Backend Setup and Run
1. Open the `server` folder.
2. Run `npm install`.
3. Create a `.env` file inside the `server` folder.
4. Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_secret
CLIENT_URL=your_frontend_url
NODE_ENV=production

```
5. Run the backend:

```bash
npm start
```

The backend API runs on the configured port.

**Important:** Never upload the `.env` file or database credentials to GitHub. Use `.env.example` as a template.

## API Routes

### Recipes
- GET `/api/recipes`
- GET `/api/recipes/:id`
- POST `/api/recipes`
- PUT `/api/recipes/:id`
- DELETE `/api/recipes/:id`

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`

## Deployed Site
https://recipe-management-f9be.onrender.com/
## Deployed API
https://recipe-house-api.onrender.com

## Team
- Haneen: Authentication and API deployment.
- Dina: Frontend, recipe cards, and frontend deployment.
- Selma: Backend API, database, and recipe model.

Recipe data and recipe cards were created by Dina.
