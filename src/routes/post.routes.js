import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/", postController.getAll);

// Rutas de Creación
router.get("/new", postController.renderNewForm);
router.post("/new", postController.createFromWeb);

// Rutas de Edición
router.get("/:id/edit", postController.renderEditForm);
router.post("/:id/edit", postController.updateFromWeb);

// Ruta de Eliminación
router.post("/:id/delete", postController.deleteFromWeb);

export default router;