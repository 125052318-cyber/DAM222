import {
    crearUsuario,
    obtenerUsuario,
    obtenerUsuarioPorId,
    eliminarUsuario,
    actualizarUsuario,
    obtenerUsuarios
} from '../repositories/usuarioRepository';

const validarDatosUsuario = (nombre , edad) => {
    if(!nombre || typeof nombre !== 'string' || nombre.trim().length < 2){
        throw new Error('El nombre es obligatorio y requiere minimo 2 carcteres');
    }

    if (edad === undefined || edad === null || String(edad).trim() === ''){
        throw new Error('La edad es obligatoria')
    }
    
    const edadNumero = Number(edad);
    if(!Number.isInteger(edadNumero) || edadNumero <= 0 || edadNumero > 110){
        throw new Error('La edad debe ser un número entre 1 y 110');
    }

    return{
        nombreLimpio: nombre.trim(),
        edadNumero,
    };
};

const validarId = (id) => {
    const idNumero = Number(id);
    if (!Number.isInteger(idNumero) || idNumero <= 0){
        throw new Error('El identificador no es valido');
    }
    return idNumero;
};

export const registrarUsuario = async (nombre , edad) => {
    const { nombreLimpio ,edadNumero } = validarDatosUsuario(nombre ,edad);
    return await crearUsuario(nombreLimpio , edadNumero); 
};

export const listarUsuarios = async () => {
    return await obtenerUsuarios();
};

export const buscarUsuarioPorId = async (id) => {
    const idNumero = validarId(id);
    return await obtenerUsuarioPorId(idNumero);
};

export const editarUsuario = async (id , nombre , edad) => {
    const idNumero = validarId(id);
    const { nombreLimpio , edadNumero } = validarDatosUsuario(nombre , edad);
    const filasAfectadas = await actualizarUsuario(idNumero , nombreLimpio , edadNumero);

    if (filasAfectadas === 0){
        throw new Error('No se encontró el usuario que intentas actualizar');
    }
    return filasAfectadas;
};

export const borrarUsuario = async (id) => {
    const idNumero = validarId(id);
    const filasAfectadas = await eliminarUsuario(idNumero);

    if(filasAfectadas === 0){
        throw new Error('No se encontro el usuario que intentas eliminar');
    }
    return filasAfectadas;
}