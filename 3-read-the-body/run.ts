// run.ts starts your server from index.ts, sends a few requests to it,
// prints what comes back, and then stops. You do not need to change this file.
import "./index.ts";

async function send(method: string, path: string, body?: string, type = "application/json"): Promise<void> {
  const res = await fetch("http://localhost:3000" + path, {
    method,
    headers: body ? { "Content-Type": type } : {},
    body,
  });
  const text = await res.text();
  console.log(method + " " + path + "  ->  " + res.status);
  console.log("   " + text.replace(/\s+/g, " ").slice(0, 110));
  console.log("");
}

await new Promise((r) => setTimeout(r, 500));
console.log("--- sending requests ---");
console.log("");
await send("GET", "/quotes");
await send("POST", "/quotes", JSON.stringify({"text":"Ship it.","author":"Me"}));
await send("GET", "/quotes");
await send("POST", "/quotes", JSON.stringify({"author":"No text"}));
console.log("--- done ---");
process.exit(0);
