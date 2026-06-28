//src/controllers/auth.controller.js
import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";
import { findByEmail } from "../models/userModels.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findByEmail(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Estas credenciales no son válidas" });
  }

  const payload = {
    id: user.id,
    email: user.email,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({ message: "Login exitoso", token });
};
