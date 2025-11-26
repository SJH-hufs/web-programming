const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

app.use(cors());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => { res.render("index"); });

app.get("/search", (req, res) => {
  const v1 = req.query.value1;
  const v2 = req.query.value2;
  res.render("get_result", { v1, v2 });
});

app.post("/submit", (req, res) => {
  const v1 = Number(req.body.value1);
  const v2 = Number(req.body.value2);
  const r1 = v1 % v2;
  res.render("post_result", { r1, v1, v2 });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});