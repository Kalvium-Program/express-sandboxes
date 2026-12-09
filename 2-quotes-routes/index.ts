import express from "express";

interface Quote {
  id: number;
  text: string;
  author: string;
}

const quotes: Quote[] = [
  { id: 1, text: "Make it work, then make it right.", author: "Kent Beck" },
  { id: 2, text: "Simplicity is prerequisite for reliability.", author: "Edsger Dijkstra" },
];

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/quotes", (req, res) => {
  res.json(quotes);
});

app.get("/quotes/1", (req, res) => {
  res.json(quotes[0]);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, () => {
  console.log("Express is running on http://localhost:3000");
});
