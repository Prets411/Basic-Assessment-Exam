const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const db = require("../db.json");

router.post("/login", (req, res) => {

  const { email, password } = req.body;

  const user = db.users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    "secretKey",
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token: token
  });
});

module.exports = router;