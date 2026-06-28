//src/midlewares/validateProducts.js
export const validateProduct = (req, res, next) => {
  const { title, price, stock, description } = req.body;

  // Validación de campos obligatorios
  if (!title || !price || !stock || !description) {
    return res.status(422).json({
      message: "Faltan datos obligatorios: title, price, stock y description son requeridos",
    });
  }

  
 if (typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(422).json({
      message: "El precio y el stock deben ser números.",
    });
  }

  // Si todo está ok, pasamos al controlador
  next();
};