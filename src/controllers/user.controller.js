// src/controllers/users.controller.js
import { findAll, findById, create, remove } from "../models/userModels.js";

export const getUsers = (req, res) => res.json(findAll());

export const getUserById = (req, res) => {
  const user = findById(Number(req.params.id));
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json(user);
};

export const createUser = (req, res) => {
  const newUser = create(req.body);
  res.status(201).json(newUser);
};

export const deleteUser = (req, res) => {
  const deleted = remove(Number(req.params.id));
  if (!deleted) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json({ message: "Usuario eliminado", user: deleted });
};