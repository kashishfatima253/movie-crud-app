import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
//different notations for importing packages
// generally for backend projects we use require
//in order to use import we can set type to module in package.json

import movieRoutes from "./routes/movieRoutes.js";

config();
connectDB();

const app = express(); //instance of app

//Routing: where you want to send the HTTP request
//In short routing just means connecting
// a URL to some logic on the server that handles it.

// API routes
app.use("/movies", movieRoutes);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
}); //callback function runs when server successfully initiates on defined port

// Handle unhandled promise rejections (e.g. database connection errors)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

//Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception", err);
  await disconnectDB();
  process.exit(1);
});
