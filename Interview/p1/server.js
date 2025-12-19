const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/interviewDB");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", UserSchema);

app.post("/user", (req, res) => {
  const user = new User(req.body);
  user.save();
  res.send("User saved");
});

app.get("/users", async (req, res) => {
  const users = User.find();
  res.json(users);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
