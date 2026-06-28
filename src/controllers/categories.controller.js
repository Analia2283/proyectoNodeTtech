// src/controllers/categories.controller.js
import { create, findAll, findById, update, remove } from "../models/categoriesModel.js";

export const createCategory = async (req, res) => {
  try {
    const newCategory = await create(req.body);
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Error al crear categoría" });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener categorías" });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await findById(req.params.id);
    if (!category) return res.status(404).json({ error: "Categoría no encontrada" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar categoría" });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCategory = await update(id, req.body);
    res.json({ message: "Categoría actualizada", category: updatedCategory });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar categoría" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const id = await remove(req.params.id);
    res.json({ message: `Categoría ID ${id} borrada exitosamente` });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar categoría" });
  }
};