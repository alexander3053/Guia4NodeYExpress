import { Router } from "express";

import {
  actualizarUsuario,
  eliminarUsuario,
  getAllUsers,
  getUserByEmail,
  getUserByName,
  postCrearUsuario,
} from "../services/userServices.js";

const router = Router();

router.get("/", getAllUsers);

router.get("/buscarPorEmail/:email", getUserByEmail);

router.get("/buscarPorNombre/:nombre", async (req, res) => {
  const { nombre } = req.params;

  try {
    const allUsersByName = await getUserByName(nombre);
    res.json(allUsersByName);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { nombre, documento, carnet, email, contrasenia } = req.body;

    const newUser = await postCrearUsuario(
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
    );

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id_usuario", async (req, res) => {
  try {
    const { nombre, documento, carnet, email, contrasenia } = req.body;

    const { id_usuario } = req.params;

    const usuario = [nombre, documento, carnet, email, contrasenia, id_usuario];

    const updatedUser = await actualizarUsuario(usuario);
    if (!updatedUser) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(201).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id_usuario", async (req, res) => {
  try {
    const { id_usuario } = req.params;

    const result = await eliminarUsuario(id_usuario);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
