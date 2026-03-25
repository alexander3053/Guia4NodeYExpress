import { pool } from "../db.js";

import bcrypt from "bcryptjs";

export const getAllUsers = async () => {
  const result = await pool.query("select * from doc.usuarios");
  return result.rows;
};

export const getUserByEmail = async (email) => {
  try {
    const result = await pool.query(
      `select * from doc.usuarios where email =$1`,
      [email],
    );
    return result.rows;
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserByName = async (nombre) => {
  const buscar = `%${nombre}%`;

  const result = await pool.query(
    `select * from doc.usuarios where nombre like $1`,
    [buscar],
  );

  return result.rows;
};

export const postCrearUsuario = async (
  nombre,
  documento,
  carnet,
  email,
  contrasenia,
) => {
  const SALT_ROUNDS = 10;

  const salt = bcrypt.genSaltSync(SALT_ROUNDS);

  const contraseniaHashed = bcrypt.hashSync(contrasenia, salt);

  try {
    const query = `insert into doc.usuarios
    (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo) 
    values ($1, $2, $3, $4, $5, 'N', null, 'A') returning *`;

    const result = await pool.query(query, [
      nombre,
      documento,
      carnet,
      email,
      contraseniaHashed,
    ]);

    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

export const actualizarUsuario = async (usuario) => {
  const query = `update doc.usuarios
  set nombre=$1, documento=$2, carnet=$3, email=$4, contrasenia=$5
  where id_usuarios = $6 returning *`;

  try {
    const result = await pool.query(query, usuario);
    if (result.rowCount === 0) return null;

    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

export const eliminarUsuario = async (id_usuario) => {
  const usuarioAEliminar = await pool.query(
    `select * from doc.usuarios where id_usuarios =$1`,
    [id_usuario],
  );

  if (usuarioAEliminar.rowCount === 0) throw new Error("Usuario no encontrado");

  const result = await pool.query(
    "delete from doc.usuarios where id_usuarios =$1",
    [id_usuario],
  );

  return {
    message: "Usuario eliminado correctamente",
    usuario: usuarioAEliminar.rows[0],
  };
};
