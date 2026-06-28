import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Extrae el token de "Bearer <TOKEN>"

  if (!token) return res.status(401).json({ error: "Token no proporcionado" });

  try { 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (error) {
    return res.status(403).json({ error: "Token inválido o expirado" })
  }

  next();
};