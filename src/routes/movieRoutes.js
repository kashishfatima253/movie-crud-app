import express from "express";

const router = express.Router();

// HTTP Methods: GET POST PUT DELETE PATCH
router.get("/hello", (req, res) => {
  res.json({ httpMethod: "get" });
});

router.post("/", (req, res) => {
  res.json({ httpMethod: "post" });
});

router.put("/", (req, res) => {
  res.json({ httpMethod: "put" });
});

router.delete("/", (req, res) => {
  res.json({ httpMethod: "delete" });
});
// in every request, there is a req and res param in
// the callback function of the request

export default router;
