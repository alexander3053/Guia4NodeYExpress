import * as userServices from "../services/userServices.js";

export const getObtenerTodosUsuarios = async (req, res, next) => {
  try {
    const result = await userServices.getAllUsers();
    res.json(result);
  } catch (error) {
    return next(error);
  }
};

export const getObtenerPorEmail = async (req, res, next) => {
  try {
    const { email } = req.params;
    const resultPorEmail = await userServices.getUserByEmail(email);
    res.json(resultPorEmail);
  } catch (error) {
    return next(error);
  }
};

export const getObtenerPorNombre = async (req, res, next) => {
  try {
    const { nombre } = req.params;
    const resultPorNombre = await userServices.getUserByName(nombre);
    res.json(resultPorNombre);
  } catch (error) {
    return next(error);
  }
};

export const postCrearUsuario = async (req, res, next) => {
  try {
    const { nombre, documento, carnet, email, contrasenia } = req.body;
    const newUser = await userServices.postCrearUsuario(
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
    );
    res.status(201).json(newUser);
  } catch (error) {
    return next(error);
  }
};

export const putActualizarUsuario = async (req, res, next) => {};

export const deleteUser = async (req, res, next) => {
  try {
    const { id_usuario } = req.params;
  } catch (error) {}
};
