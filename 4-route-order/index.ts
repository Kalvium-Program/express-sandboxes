import express from "express";

const app = express();

// Try it: this 404 is in the wrong place. Move it to the bottom, just above
// app.listen, and run again.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/quotes", (req, res) => {
  res.json([{ id: 1, text: "Make it work, then make it right.", author: "Kent Beck" }]);
});

app.listen(3000, () => {
  console.log("Express is running on http://localhost:3000");
});
