import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Express is running on http://localhost:3000");
});
