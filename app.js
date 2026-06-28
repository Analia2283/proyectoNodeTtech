import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import productsRouter from "./src/routes/products.router.js";
import categoriesRouter from "./src/routes/categories.router.js";
import usersRouter from "./src/routes/users.router.js";
import authRouter from "./src/routes/auth.router.js";
import db from "./src/config/firebase.js";



import { notFoundHandler, globalErrorHandler } from "./src/midlewares/errorHandler.js";

const app = express();


app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    message: "Servidor funcionando correctamente",
  });
});

app.use("/api/products", productsRouter); // api/products/...es el prefijo para todas las rutas de productos
app.use("/api/categories", categoriesRouter); // lo mismo para categorias
app.use("/api/users", usersRouter); // lo mismo para usuarios
app.use("/api/auth", authRouter); // lo mismo para autenticación
app.get("/up", (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor activo",
  });
});


app.use(notFoundHandler);
app.use(globalErrorHandler);



export default app;