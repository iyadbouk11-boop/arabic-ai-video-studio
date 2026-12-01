const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const API = "https://api.magichour.ai";

app.get("/", (req, res) => {
  res.json({ message: "خادم مولد الفيديو يعمل" });
});

app.post("/generate", async (req, res) => {
  try {
    const { prompt, duration, ratio } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "اكتب وصف الفيديو" });
    }

    const response = await fetch(`${API}/v1/text-to-video`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MAGIC_HOUR_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        end_seconds: Number(duration) || 5,
        aspect_ratio: ratio || "9:16",
        style: { prompt: prompt.trim() },
        model: "ltx-2.5",
        resolution: "480p",
        name: "Arabic AI Video"
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "حدث خطأ في الخادم" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
