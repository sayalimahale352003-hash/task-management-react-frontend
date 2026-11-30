const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { dbPromise } = require("../config/db");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Name is required"
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    if (!validateEmail(email.trim())) {
      return res.status(400).json({
        message: "Please provide a valid email"
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const db = await dbPromise;

    const existingUser = await db.get(
      "SELECT id FROM users WHERE email = ?",
      normalizedEmail
    );

    if (existingUser) {
      return res.status(400).json({
        message: "Email is already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const result = await db.run(
      `
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
      `,
      name.trim(),
      normalizedEmail,
      hashedPassword
    );

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: result.lastID,
        name: name.trim(),
        email: normalizedEmail
      }
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required"
      });
    }

    const db = await dbPromise;

    const user = await db.get(
      "SELECT * FROM users WHERE email = ?",
      email.trim().toLowerCase()
    );

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn:
          process.env.JWT_EXPIRES_IN || "1d"
      }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

module.exports = {
  register,
  login
};