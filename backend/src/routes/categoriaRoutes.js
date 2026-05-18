import express from "express";
import Categoria from "../models/categoria.js";

const router = express.Router();

// GET: Obtener todas las categorías
router.get("/", async (req, res) => {
    try {
        const categorias = await Categoria.find();
        res.json({ data: categorias });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Crear una nueva categoría
router.post("/", async (req, res) => {
    const nuevaCategoria = new Categoria({
        nombre: req.body.nombre,
        descripcion: req.body.descripcion
    });

    try {
        const categoriaGuardada = await nuevaCategoria.save();
        res.status(201).json({ data: categoriaGuardada });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Eliminar una categoría por ID
router.delete("/:id", async (req, res) => {
    try {
        await Categoria.findByIdAndDelete(req.params.id);
        res.json({ message: "Categoría eliminada con éxito" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;