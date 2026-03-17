const jwt = require("jsonwebtoken");

const ADMIN = {
  email: "admin@insurance.com",
  password: "admin123"
};

exports.login = (req, res) => {

  const { email, password } = req.body;

  if (email !== ADMIN.email || password !== ADMIN.password) {

    return res.status(401).json({
      message: "Invalid credentials"
    });

  }

  const token = jwt.sign(
    { email: ADMIN.email },
    "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({ token });

};