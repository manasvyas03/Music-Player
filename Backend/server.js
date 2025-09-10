const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());

// Songs
const musicDir = path.join(__dirname, "songs");

// List
app.get("/songs", (req, res) => {
  fs.readdir(musicDir, (err, files) => {
    if (err) return res.status(500).json({ error: "Error reading songs" });
    const songs = files.map(file => ({
      name: file,
      url: `http://localhost:5000/songs/${file}`
    }));
    res.json(songs);
  });
});

// Stream
app.get("/songs/:filename", (req, res) => {
  const filePath = path.join(musicDir, req.params.filename);
  if (!fs.existsSync(filePath)) return res.status(404).send("File not found");

  res.setHeader("Content-Type", "audio/mpeg");
  fs.createReadStream(filePath).pipe(res);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
