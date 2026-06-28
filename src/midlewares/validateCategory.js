// src/midlewares/validateCategory.js
export const validateCategory = (req, res, next) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(422).json({
      error: "El campo 'title' es obligatorio y debe ser un texto válido",
    });
  }

  if (title.trim().length < 3 || title.trim().length > 50) {
    return res.status(422).json({
      error: "El título debe tener entre 3 y 50 caracteres",
    });
  }

  req.body.title = title.trim();

  next();
};
