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

// Try it: put // in front of the next line, run again, and watch POST /quotes fail.
app.use(express.json());

app.get("/quotes", (req, res) => {
  res.json(quotes);
});

app.post("/quotes", (req, res) => {
  console.log("req.body is", req.body);
  const text = req.body?.text;
  const author = req.body?.author ?? "Unknown";

  if (typeof text !== "string" || text.trim() === "") {
    res.status(400).json({ error: "text is required" });
    return;
  }

  const quote: Quote = { id: quotes.length + 1, text, author };
  quotes.push(quote);
  res.status(201).json(quote);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, () => {
  console.log("Express is running on http://localhost:3000");
});
