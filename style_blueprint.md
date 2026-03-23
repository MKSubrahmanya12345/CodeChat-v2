# 🏗️ CodeChat v2 — Complete Style Blueprint

> Extracted from reference repo: [burakorkmez/fullstack-chat-app](https://github.com/burakorkmez/fullstack-chat-app)

This is the **master style document** that the AI in CodeChat v2 will follow as a strict system constraint — not a prompt, but a hardcoded rule system.

---

## 📁 Full Project Structure

```
project-root/
├── package.json              ← root scripts (build, start)
├── backend/
│   ├── package.json          ← "type": "module", scripts: dev/start
│   └── src/
│       ├── index.js          ← entry point
│       ├── routes/           ← *.route.js
│       ├── controllers/      ← *.controller.js
│       ├── models/           ← *.model.js
│       ├── middleware/        ← *.middleware.js
│       └── lib/              ← utilities (db.js, utils.js, cloudinary.js, socket.js)
└── frontend/
    ├── package.json          ← Vite + React
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/       ← PascalCase.jsx (Navbar.jsx, Sidebar.jsx)
        │   └── skeletons/    ← loading skeleton components
        ├── pages/            ← PascalCase Page.jsx (HomePage.jsx, LoginPage.jsx)
        ├── store/            ← use[Name]Store.js (Zustand stores)
        ├── lib/              ← axios.js, utils.js
        └── constants/        ← static data
```

---

## 🔧 Backend Rules

### Root `package.json`
```json
{
  "scripts": {
    "build": "npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend",
    "start": "npm run start --prefix backend"
  }
}
```

### Backend `package.json`
```json
{
  "main": "src/index.js",
  "type": "module",
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

### `index.js` — Strict Order
```
1. Core imports (express, dotenv, cookieParser, cors, path)
2. Lib imports (connectDB from lib/db.js)
3. Route imports (authRoutes, messageRoutes)
4. App import from lib/socket.js (app, server)
5. dotenv.config()
6. Constants (PORT, __dirname)
7. Middleware (express.json(), cookieParser(), cors())
8. Route mounting (app.use("/api/auth", authRoutes))
9. Production static serving
10. server.listen() with connectDB() inside callback
```

### Controller Pattern
```javascript
export const controllerName = async (req, res) => {
  // Destructure from req.body at top
  const { field1, field2 } = req.body;
  try {
    // Validation first
    if (!field1) {
      return res.status(400).json({ message: "Field is required" });
    }
    
    // Business logic
    // ...
    
    // Success response
    res.status(200).json(result);
  } catch (error) {
    console.log("Error in controllerName controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
```

> [!IMPORTANT]
> - Always `export const` (named export), NOT `export default`
> - Destructure `req.body` BEFORE the try-catch
> - `console.log` the error (not console.error)
> - Always return `{ message: "..." }` format

### Model Pattern
```javascript
import mongoose from "mongoose";

const nameSchema = new mongoose.Schema(
  {
    fieldName: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const ModelName = mongoose.model("ModelName", nameSchema);

export default ModelName;
```

> [!IMPORTANT]
> - Schema definition uses `new mongoose.Schema()`, NOT `Schema` destructured
> - Always `{ timestamps: true }` as second arg
> - Model variable is PascalCase
> - `export default` for models

### Route Pattern
```javascript
import express from "express";
import { handler1, handler2 } from "../controllers/name.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/endpoint", handler1);
router.get("/endpoint", protectRoute, handler2);

export default router;
```

> [!IMPORTANT]
> - File naming: `name.route.js`
> - Always `export default router`
> - Auth-protected routes use `protectRoute` middleware

### Middleware Pattern
```javascript
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No Token Provided" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized - Invalid Token" });
    }
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("Error in protectRoute middleware: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
```

### Lib Utilities

#### `lib/db.js`
```javascript
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};
```

#### `lib/utils.js` (JWT)
```javascript
import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "development",
  });

  return token;
};
```

#### `lib/cloudinary.js`
```javascript
import { v2 as cloudinary } from "cloudinary";
import { config } from "dotenv";
config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
export default cloudinary;
```

#### `lib/socket.js`
```javascript
import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: ["http://localhost:5173"] },
});

// userSocketMap pattern: { userId: socketId }
const userSocketMap = {};

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;
  if (userId) userSocketMap[userId] = socket.id;
  io.emit("getOnlineUsers", Object.keys(userSocketMap));
  socket.on("disconnect", () => {
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };
```

### Backend Dependencies (Always)
```
express, mongoose, dotenv, jsonwebtoken, bcryptjs, 
cookie-parser, cors, socket.io, cloudinary
```
Dev: `nodemon`

---

## ⚛️ Frontend Rules

### Frontend Stack
```
react, react-dom, react-router-dom, axios, zustand, 
lucide-react, react-hot-toast, socket.io-client
```
Dev: `vite, @vitejs/plugin-react, tailwindcss, daisyui, autoprefixer, postcss`

### `main.jsx`
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

### `App.jsx` Pattern
```
1. Component imports (Navbar)
2. Page imports (HomePage, LoginPage, etc.)
3. Library imports (Routes, Route, Navigate)
4. Store imports (useAuthStore, useThemeStore)
5. Hook imports (useEffect)
6. Icon imports (Loader from lucide-react)
7. Toast import (Toaster from react-hot-toast)

const App = () => {
  // Destructure stores
  // useEffect for checkAuth
  // Loading state check
  // Return with data-theme, Navbar, Routes, Toaster
};
export default App;
```

### Zustand Store Pattern
```javascript
import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useNameStore = create((set, get) => ({
  // State
  data: null,
  isLoading: false,
  
  // Actions
  fetchData: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/endpoint");
      set({ data: res.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLoading: false });
    }
  },
}));
```

> [!IMPORTANT]
> - File naming: `use[Name]Store.js`
> - Always use `axiosInstance` from `lib/axios.js`
> - Toast for user-facing errors
> - `console.log` for dev errors
> - `finally` block for loading states

### Axios Instance
```javascript
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api",
  withCredentials: true,
});
```

### Component Pattern
```
- Arrow function: const ComponentName = () => { ... }
- export default ComponentName
- PascalCase filenames: ComponentName.jsx
- Pages suffixed with "Page": LoginPage.jsx, HomePage.jsx
- Use Tailwind + DaisyUI classes
- Icons from lucide-react
- Destructure store hooks at top of component
```

### CSS
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
> Styling is 100% Tailwind + DaisyUI. No custom CSS.

---

## 🏷️ Naming Conventions Summary

| Element | Convention | Example |
|---|---|---|
| Backend files | `lowercase.type.js` | `auth.controller.js`, `user.model.js` |
| Frontend pages | `PascalCasePage.jsx` | `LoginPage.jsx` |
| Frontend components | `PascalCase.jsx` | `Navbar.jsx`, `ChatContainer.jsx` |
| Zustand stores | `use[Name]Store.js` | `useAuthStore.js` |
| Frontend lib | `lowercase.js` | `axios.js`, `utils.js` |
| Models | PascalCase variable | `const User = mongoose.model("User", ...)` |
| Controllers | camelCase named export | `export const signup = async (req, res) => {}` |
| Routes | `express.Router()` default export | `export default router` |

---

## 🔄 Execution Flow (Build Order)

```
1. Create directory structure (backend/src/*, frontend/src/*)
2. Initialize package.json files
3. Install dependencies
4. Create lib/ files (db.js, cloudinary.js, socket.js, utils.js)
5. Create Mongoose models
6. Create middleware
7. Create controllers
8. Create routes
9. Assemble index.js
10. Setup frontend (Vite + React)
11. Create frontend lib/ (axios.js, utils.js)
12. Create Zustand stores
13. Create pages
14. Create components
15. Assemble App.jsx and main.jsx
```

---

## 📊 Validation Criteria

If the AI generates code for "build a chat app", the output must:
- ✅ Match the folder structure exactly
- ✅ Use identical file naming patterns
- ✅ Follow the same import ordering
- ✅ Use the same error handling patterns
- ✅ Use the same dependencies (no substitutions)
- ✅ Match the controller/model/route templates
- ✅ Use Zustand (not Redux, not Context API)
- ✅ Use axios (not fetch)
- ✅ Use DaisyUI + Tailwind (not Material UI, not Chakra)
- ✅ Use lucide-react (not react-icons, not heroicons)
