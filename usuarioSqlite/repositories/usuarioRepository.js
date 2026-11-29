import { getDB } from "../database/database";

export const crearUsuario = async (nombre , edad) => {
    const db = await getDB();
    const resultado = await db.runAsync(
        'INSERT INTO usuarios  (nombre , edad) VALUES (? , ?);',
        [nombre,edad]
    );
    return resultado.lastInsertRowId;
};

export const obtenerUsuarios = async () => {
    const db = await getDB();
    const filas = await db.getAllAsync(
        'SELECT id , nombre , edad FROM usuarios ORDER BY id DESC;'
    );
    return filas;
}

export const obtenerUsuarioPorId = async (id) => {
    const db = await getDB();
    const fila = await db.getFirstAsync(
        'SELECT id , nombre , edad FROM usuarios WHERE id = ?;',
        [id]
    );
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const db = await getDB();
  const resultado = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
    [nombre, edad, id]
  );
  return resultado.changes;
};

export const eliminarUsuario = async (id) => {
  const db = await getDB();
  const resultado = await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?;',
    [id]
  );
  return resultado.changes;
};