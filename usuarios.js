/**
 * DATAPLAY - Librería de Lógica de Usuarios (RBAC)
 */
const DB_NAME = "dataplay_db";

const inicializarDB = () => {
    if (!localStorage.getItem(DB_NAME)) {
        const adminInicial = [
            { id: 1, user: "admin@dataplay.com", pass: "admin123", rol: "admin", nombre: "Administrador", estado: "Activo" },
            { id: 2, user: "profe@dataplay.com", pass: "profe123", rol: "profesor", nombre: "Juliana Fajardo", estado: "Activo" }
        ];
        localStorage.setItem(DB_NAME, JSON.stringify(adminInicial));
    }
};

const validarLogin = (correo, pass) => {
    const usuarios = JSON.parse(localStorage.getItem(DB_NAME)) || [];
    const usuario = usuarios.find(u => u.user === correo && u.pass === pass);

    if (usuario) {
        localStorage.setItem("sesion_activa", JSON.stringify({
            id: usuario.id,
            nombre: usuario.nombre,
            rol: usuario.rol
        }));
        return { success: true, rol: usuario.rol };
    }
    return { success: false, msg: "Credenciales incorrectas." };
};

// Función para que el profesor guarde lecciones
function guardarLeccion(titulo, modulo, tipo, link, descripcion) {
    // 1. Obtener lo que ya existe o crear un array vacío
    let baseContenidos = JSON.parse(localStorage.getItem('dataplay_contenidos')) || [];

    // 2. Crear el objeto de la lección
    const nuevaLeccion = {
        id: Date.now(), // ID único basado en el tiempo
        titulo: titulo,
        modulo: modulo, // '1' o '2'
        tipo: tipo,
        link: link,
        descripcion: descripcion,
        fecha: new Date().toLocaleDateString()
    };

    // 3. Guardar y actualizar LocalStorage
    baseContenidos.push(nuevaLeccion);
    localStorage.setItem('dataplay_contenidos', JSON.stringify(baseContenidos));

    return { success: true, msg: "¡Material publicado correctamente!" };
}

// Llamamos a inicializar al cargar el script
inicializarDB();