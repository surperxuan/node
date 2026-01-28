// index.js
const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/visit", (req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.send("拜拜");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  console.log(`visit http://127.0.0.1:${port}`);
});
