const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// middleware
app.use(cors());
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hello world from express.js....!!!");
});

const users = [
  { id: 1, name: "Nijhum", age: 25, email: "nijhumkhandoker9@gmail.com" },
  { id: 2, name: "Tabassum", age: 21, email: "nawsheentabassum@gmail.com" },
  { id: 3, name: "Lily", age: 25, email: "lily2158@gmail.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});
app.post("/users", (req, res) => {
  console.log("Data from the request", req.body);
  res.send({success: true, message: "Post method is working"});
});

app.get("/about", (req, res) => {
  res.send("About API from express.js....!!!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
