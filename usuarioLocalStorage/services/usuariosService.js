import { eliminarDato, guardarDato, obtenerDato } from "../storage/localStorage";

const CLAVE = "usuarios";

export const validarUsuario = (usuario) => {
  if (!usuario?.nombre || usuario.nombre.trim() === "") {
    return "El nombre es obligatorio";
  }
  if (
    usuario?.edad === undefined ||
    String(usuario.edad).trim() === "" ||
    isNaN(Number(usuario.edad))
  ) {
    return "La edad debe ser un número";
  }
  if (Number(usuario.edad) <= 0) {
    return "La edad debe ser mayor a 0";
  }
  return null;
};

export const obtenerUsuarios = async () => {
  const usuarios = await obtenerDato(CLAVE);
  return Array.isArray(usuarios) ? usuarios : [];
};

export const obtenerUsuarioPorId = async (id) => {
  const usuarios = await obtenerUsuarios();
  return usuarios.find((u) => String(u.id) === String(id)) || null;
};

export const agregarUsuario = async (usuario) => {
  const error = validarUsuario(usuario);
  if (error) return { ok: false, mensaje: error };

  const usuarios = await obtenerUsuarios();
  usuarios.push({
    id: Date.now(),
    nombre: usuario.nombre.trim(),
    edad: Number(usuario.edad),
  });
  await guardarDato(CLAVE, usuarios);
  return { ok: true };
};

export const actualizarUsuario = async (id, datos) => {
  const error = validarUsuario(datos);
  if (error) return { ok: false, mensaje: error };

  const usuarios = await obtenerUsuarios();
  const existe = usuarios.some((u) => String(u.id) === String(id));
  if (!existe) {
    return { ok: false, mensaje: "Usuario no encontrado" };
  }

  const nuevos = usuarios.map((u) =>
    String(u.id) === String(id)
      ? { ...u, nombre: datos.nombre.trim(), edad: Number(datos.edad) }
      : u
  );
  await guardarDato(CLAVE, nuevos);
  return { ok: true };
};

export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  const nuevos = usuarios.filter((u) => String(u.id) !== String(id));
  await guardarDato(CLAVE, nuevos);
  return { ok: true };
};

export const limpiarUsuarios = async () => {
  await eliminarDato(CLAVE);
  return { ok: true };
};
