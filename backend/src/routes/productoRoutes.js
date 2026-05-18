import express from "express";
import Producto from "../models/Producto.js";

const router = express.Router();

// GET: Obtener todos los productos
router.get("/", async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json({ data: productos });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Crear un nuevo producto
router.post("/", async (req, res) => {
    const nuevoProducto = new Producto({
        nombre: req.body.nombre,
        precio: req.body.precio,
        stock: req.body.stock
    });

    try {
        const productoGuardado = await nuevoProducto.save();
        res.status(201).json({ data: productoGuardado });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Eliminar un producto
router.delete("/:id", async (req, res) => {
    try {
        await Producto.findByIdAndDelete(req.params.id);
        res.json({ message: "Producto eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;