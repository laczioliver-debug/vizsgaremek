// Our server: it sends the page and the data.
const express = require("express");
const app = express();

// Everything in the public folder goes out as it is: the page, its css and js.
app.use(express.static(__dirname + "/public"));

// The list for our screen. For now it comes from the JSON file.
// Later this line will ask the database instead.
app.get("/api/shelves", (req, res) => {
  res.json(require("./data/shelves.json"));
});

app.get("/api/trucks", (req, res) => {
  res.json(require("./data/trucks.json"));
});

app.get("/api/packages", (req, res) => {
  res.json(require("./data/packages.json"));
});

app.get("/api/warehouse-data", (req, res) => {
  res.json({
    shelves: require("./data/shelves.json"),
    trucks: require("./data/trucks.json"),
    packages: require("./data/packages.json"),
  });
});


app.listen(3000, () => {
  console.log("Running: http://localhost:3000");
});