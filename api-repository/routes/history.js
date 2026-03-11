const express = require("express");

const router = express.Router();

let history = [];

router.get("/", (req, res) => {
  res.json(history);
});

router.post("/", (req, res) => {

  const { ip } = req.body;

  history.push({
    id: Date.now(),
    ip
  });

  res.json({
    message: "Saved",
    history
  });
});

router.delete("/", (req, res) => {

  const { ids } = req.body;

  history = history.filter(
    (item) => !ids.includes(item.id)
  );

  res.json(history);
});

module.exports = router;