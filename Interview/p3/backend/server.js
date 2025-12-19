const express = require("express");
const app = express();

app.get("/students", (req, res) => {
  res.json({
    students: [
      { id: 1, name: "Arun" },
      { id: 2, name: "Priya" }
    ]
  });
});

app.listen(4000, () => {
  console.log("Backend running on port 4000");
});
