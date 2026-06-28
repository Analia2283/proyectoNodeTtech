// src/midlewares/errorHandler.js

// Este middleware se encarga específicamente de las rutas inexistentes (404)
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    message: `La ruta ${req.originalUrl} no existe en este servidor`
  });
};

// Este middleware captura errores inesperados del servidor (500)
export const globalErrorHandler = (err, req, res, next) => {
  console.error(err.stack); 
  res.status(500).json({
    error: "Error del servidor",
    message: "Ups, algo salió mal en el servidor, intenta más tarde"
  });
};