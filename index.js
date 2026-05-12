const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello world from express.js....!!!!!");
});

const users = [
  { id: 1, name: "Nijhum", email: "nijhumkhandoker9@gmail.com" },
  { id: 2, name: "Tabassum", email: "nawsheentabassum@gmail.com" },
  { id: 3, name: "Lily", email: "lily2158@gmail.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});
app.post("/users", (req, res) => {
  console.log("Data from the request", req.body);
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);
  res.send({ success: true, data: newUser, message: "Post method is working" });
});

app.get("/about", (req, res) => {
  res.send("About API from express.js....!!!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
