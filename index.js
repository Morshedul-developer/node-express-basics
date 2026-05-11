const express = require("express");
const app = express();
const port = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Hello world from express.js....!!!");
});

const users = [
  { name: "Nijhum", age: 25, email: "nijhumkhandoker9@gmail.com" },
  { name: "Tabassum", age: 21, email: "nawsheentabassum@gmail.com" },
  { name: "Lily", age: 25, email: "lily2158@gmail.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});
app.post("/users", (req, res) => {
    console.log("Post method is working");
    res.send("Post method is working");
})

app.get("/about", (req, res) => {
  res.send("About API from express.js....!!!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
