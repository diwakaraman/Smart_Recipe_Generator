## Smart Recipe Generator (MERN)

End-to-end MERN stack app that recommends recipes based on pantry ingredients, dietary preferences, and cooking filters. Users can rate and save meals while the engine surfaces personalized suggestions.

### Tech stack
- Backend: Express 5, MongoDB (Mongoose), Nodemon
- Frontend: React + Vite, axios, lucide-react

### Quick start

1. **Environment variables**
   ```bash
   cp server/env.sample server/.env
   ```
   Update `MONGODB_URI` if you are not using the default local Mongo instance.

2. **Install dependencies**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Seed recipe collection**
   ```bash
   cd server
   npm run seed
   ```

4. **Run the stack**
   ```bash
   # Terminal 1
   cd server
   npm run dev

   # Terminal 2
   cd client
   npm run dev
   ```

   Visit `http://localhost:5173`. The Vite dev server proxies API calls to `http://localhost:5000`.

### API overview

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/recipes/generate` | Rank recipes by supplied ingredients & filters |
| GET | `/api/recipes` | List recipes with filter query params |
| POST | `/api/recipes/:id/rate` | Create/update rating (1-5) for recipe |
| POST | `/api/users/:userId/preferences` | Save dietary preferences |
| POST | `/api/users/:userId/favorites` | Add/remove favorites |
| GET | `/api/users/:userId/suggestions` | Personalized recipe suggestions |

### Frontend highlights
- Ingredient chip input + mock “photo upload” action for future CV extension
- Dietary picker, cooking time slider, difficulty selector, serving size scaling request
- Recipe cards show steps, nutritional macros, difficulty, missing ingredients count
- Favorites rail and rating widget sync with backend

### Testing
- Exercise the backend with REST client (Thunder Client / Postman) or the provided UI
- Example request:
  ```bash
  curl -X POST http://localhost:5000/api/recipes/generate \
    -H "Content-Type: application/json" \
    -d '{"ingredients":["spinach","garlic","chickpeas"],"dietaryPreferences":["vegetarian"],"filters":{"difficulty":"easy","maxCookTime":30},"servings":2}'
  ```

