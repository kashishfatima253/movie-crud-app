import express from "express";
import { login, logout, register } from "../controllers/authController.js";
import { addToWatchlist } from "../controllers/watchlistController.js";

const router = express.Router();

// HTTP Methods: GET POST PUT DELETE PATCH
router.post("/", addToWatchlist);
// router.post("/login", login);
// router.post("/logout", logout);

// a controller is an organized way to the callback function in a request

export default router;
