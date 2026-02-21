const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const asyncHandler = require("express-async-handler");
const { sequelize, Item } = require("./models");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

sequelize.sync({ alter: true }).then(() => console.log("✅ Database Synced"));

// CRUD Routes
app.get("/items", asyncHandler(async (req, res) => {
  const items = await Item.findAll();
  res.json(items);
}));

app.post("/items", asyncHandler(async (req, res) => {
  const newItem = await Item.create(req.body);
  res.json(newItem);
}));

app.put("/items/:id", asyncHandler(async (req, res) => {
  await Item.update(req.body, { where: { id: req.params.id } });
  res.json(req.body);
}));

app.delete("/items/:id", asyncHandler(async (req, res) => {
  await Item.destroy({ where: { id: req.params.id } });
  res.json({ id: req.params.id });
}));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
