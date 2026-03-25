import { Router } from "express";

import * as userController from "../controllers/usersController.js";
import {
  createUserValidators,
  runValidations,
  deleteUsuario,
} from "../middlewares/validator.js";

const router = Router();

router.get("/", userController.getObtenerTodosUsuarios);

router.get("/buscarPorEmail/:email", userController.getObtenerPorEmail);

router.get("/buscarPorNombre/:nombre", userController.getObtenerPorNombre);

router.post(
  "/",
  runValidations(createUserValidators),
  userController.postCrearUsuario,
);

router.put("/:id_usuario", userController.putActualizarUsuario);

router.delete("/:id_usuario", runValidations(), userController.deleteUser);

export default router;
