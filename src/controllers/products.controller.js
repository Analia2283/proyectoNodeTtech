// src/controllers/products.controller.js
import {
  findAllModels,
  findByIdModel,
  createProductModel,
  removeProductModel,
  updateProductModel,
} from "../models/productModel.js";

// GET - Listar todos
export const getProducts = async (req, res) => {
  try {
    const products = await findAllModels();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

// GET - Por ID
export const getProductById = async (req, res) => {
  try {
    const product = await findByIdModel(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Producto no encontrado" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar producto" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, price, description, stock } = req.body;
    // Validar que los campos obligatorios estén presentes.
    if (!title || !price || !description || !stock) {
      return res.status(422).json({
        message: "Faltan datos obligatorios (title, price, description, stock)",
      });
    }
    const newProduct = await createProductModel({
      title,
      price,
      description,
      stock,
    });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ message: "Error interno al crear el producto" });
  }
};

// PUT - Actualizar
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, description, stock } = req.body;

    if (!title || !price || !description || !stock) {
      return res.status(422).json({ message: "Faltan datos obligatorios" });
    }

    const updatedProduct = await updateProductModel(id, {
      title,
      price,
      description,
      stock,
    });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto actualizado", product: updatedProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno en el servidor" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await removeProductModel(id);

    if (!deletedProduct) {
      return res
        .status(404)
        .json({ message: "Producto no encontrado en la base de datos" });
    }

    res.json({
      message: "Producto eliminado con éxito",
      product: deletedProduct,
    });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ message: "Error al eliminar el producto" });
  }
};
