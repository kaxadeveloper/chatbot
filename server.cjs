// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const fetch = require("node-fetch");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(bodyParser.json());

// const GEMINI_API_KEY = "AIzaSyBANvNoZmJmiSNdQfwntWnRznO4CAfzRxo";

// app.post("/api/generate", async (req, res) => {
//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(req.body),
//       }
//     );

//     const data = await response.json();
//     res.json(data);
//   } catch (err) {
//     console.error("Backend error:", err);
//     res.status(500).json({ error: "Failed to contact Gemini API." });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Use dynamic import for fetch in .cjs
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const GEMINI_API_KEY = "AIzaSyBANvNoZmJmiSNdQfwntWnRznO4CAfzRxo";

app.post("/api/generate", async (req, res) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Backend error:", err);
    res.status(500).json({ error: "Failed to contact Gemini API." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

