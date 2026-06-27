//==================== AUTORES ====================

const URL_AUTORES = "http://localhost:8080/api/autores";

listarAutores();

// Listar autores
function listarAutores() {

    fetch(URL_AUTORES)
        .then(res => res.json())
        .then(datos => {

            let filas = "";

            datos.forEach(autor => {

                filas += `
                <tr>
                    <td>${autor.id}</td>
                    <td>${autor.nombre}</td>
                    <td>${autor.apellido}</td>
                    <td>${autor.edad}</td>
                    <td>${autor.correo}</td>
                    <td>

                        <button class="accion-editar"
                        onclick="editarAutor(${autor.id},
                        '${autor.nombre}',
                        '${autor.apellido}',
                        ${autor.edad},
                        '${autor.correo}')">

                        Editar

                        </button>

                        <button class="accion-eliminar"
                        onclick="eliminarAutor(${autor.id})">

                        Eliminar

                        </button>

                    </td>
                </tr>
                `;

            });

            document.getElementById("tablaAutores").innerHTML = filas;

        });

}

// Guardar o actualizar
function guardarAutor() {

    const id = document.getElementById("autorId").value;

    const autor = {

        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        edad: parseInt(document.getElementById("edad").value),
        correo: document.getElementById("correo").value

    };

    if (id == "") {

        fetch(URL_AUTORES, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(autor)

        })
        .then(() => {

            listarAutores();
            limpiarAutor();

        });

    } else {

        fetch(URL_AUTORES + "/" + id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(autor)

        })
        .then(() => {

            listarAutores();
            limpiarAutor();

        });

    }

}

// Cargar datos al formulario
function editarAutor(id, nombre, apellido, edad, correo) {

    document.getElementById("autorId").value = id;

    document.getElementById("nombre").value = nombre;

    document.getElementById("apellido").value = apellido;

    document.getElementById("edad").value = edad;

    document.getElementById("correo").value = correo;

}

// Eliminar
function eliminarAutor(id) {

    if (confirm("¿Desea eliminar este autor?")) {

        fetch(URL_AUTORES + "/" + id, {

            method: "DELETE"

        })
        .then(() => {

            listarAutores();

        });

    }

}

// Limpiar formulario
function limpiarAutor() {

    document.getElementById("autorId").value = "";

    document.getElementById("nombre").value = "";

    document.getElementById("apellido").value = "";

    document.getElementById("edad").value = "";

    document.getElementById("correo").value = "";

}
//==================== PERFILES ====================

const URL_PERFILES = "http://localhost:8080/api/perfiles";

listarPerfiles();

// Listar perfiles
function listarPerfiles() {

    fetch(URL_PERFILES)
        .then(res => res.json())
        .then(datos => {

            let filas = "";

            datos.forEach(perfil => {

                filas += `
                <tr>

                    <td>${perfil.id}</td>

                    <td>${perfil.nacionalidad}</td>

                    <td>${perfil.biografia}</td>

                    <td>${perfil.paginaweb}</td>

                    <td>${perfil.autor ? perfil.autor.id : ""}</td>

                    <td>

                        <button class="accion-editar"
                        onclick="editarPerfil(
                        ${perfil.id},
                        '${perfil.nacionalidad}',
                        '${perfil.biografia}',
                        '${perfil.paginaweb}',
                        ${perfil.autor ? perfil.autor.id : 0}
                        )">

                        Editar

                        </button>

                        <button class="accion-eliminar"
                        onclick="eliminarPerfil(${perfil.id})">

                        Eliminar

                        </button>

                    </td>

                </tr>
                `;

            });

            document.getElementById("tablaPerfiles").innerHTML = filas;

        });

}

// Guardar o actualizar
function guardarPerfil() {

    const id = document.getElementById("perfilId").value;

    const perfil = {

        nacionalidad: document.getElementById("nacionalidad").value,

        biografia: document.getElementById("biografia").value,

        paginaweb: document.getElementById("paginaweb").value,

        autor: {
            id: parseInt(document.getElementById("autorPerfil").value)
        }

    };

    if (id == "") {

        fetch(URL_PERFILES, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(perfil)

        })
        .then(() => {

            listarPerfiles();
            limpiarPerfil();

        });

    } else {

        fetch(URL_PERFILES + "/" + id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(perfil)

        })
        .then(() => {

            listarPerfiles();
            limpiarPerfil();

        });

    }

}

// Editar
function editarPerfil(id, nacionalidad, biografia, paginaweb, autorId) {

    document.getElementById("perfilId").value = id;

    document.getElementById("nacionalidad").value = nacionalidad;

    document.getElementById("biografia").value = biografia;

    document.getElementById("paginaweb").value = paginaweb;

    document.getElementById("autorPerfil").value = autorId;

}

// Eliminar
function eliminarPerfil(id) {

    if (confirm("¿Desea eliminar este perfil?")) {

        fetch(URL_PERFILES + "/" + id, {

            method: "DELETE"

        })
        .then(() => {

            listarPerfiles();

        });

    }

}

// Limpiar formulario
function limpiarPerfil() {

    document.getElementById("perfilId").value = "";

    document.getElementById("nacionalidad").value = "";

    document.getElementById("biografia").value = "";

    document.getElementById("paginaweb").value = "";

    document.getElementById("autorPerfil").value = "";

}
//==================== LIBROS ====================

const URL_LIBROS = "http://localhost:8080/api/libros";

listarLibros();

// Listar libros
function listarLibros() {

    fetch(URL_LIBROS)
        .then(res => res.json())
        .then(datos => {

            let filas = "";

            datos.forEach(libro => {

                filas += `
                <tr>

                    <td>${libro.id}</td>

                    <td>${libro.titulo}</td>

                    <td>${libro.descripcion}</td>

                    <td>${libro.autor ? libro.autor.nombre : ""}</td>

                    <td>

                        <button class="accion-editar"
                        onclick="editarLibro(
                        ${libro.id},
                        '${libro.titulo}',
                        '${libro.descripcion}',
                        ${libro.autor ? libro.autor.id : 0}
                        )">

                        Editar

                        </button>

                        <button class="accion-eliminar"
                        onclick="eliminarLibro(${libro.id})">

                        Eliminar

                        </button>

                    </td>

                </tr>

                `;

            });

            document.getElementById("tablaLibros").innerHTML = filas;

        });

}

// Guardar o actualizar
function guardarLibro() {

    const id = document.getElementById("libroId").value;

    const libro = {

        titulo: document.getElementById("titulo").value,

        descripcion: document.getElementById("descripcionLibro").value,

        autor: {
            id: parseInt(document.getElementById("autorLibro").value)
        }

    };

    if (id == "") {

        fetch(URL_LIBROS, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(libro)

        })
        .then(() => {

            listarLibros();
            limpiarLibro();

        });

    } else {

        fetch(URL_LIBROS + "/" + id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(libro)

        })
        .then(() => {

            listarLibros();
            limpiarLibro();

        });

    }

}

// Editar
function editarLibro(id, titulo, descripcion, autorId) {

    document.getElementById("libroId").value = id;

    document.getElementById("titulo").value = titulo;

    document.getElementById("descripcionLibro").value = descripcion;

    document.getElementById("autorLibro").value = autorId;

}

// Eliminar
function eliminarLibro(id) {

    if (confirm("¿Desea eliminar este libro?")) {

        fetch(URL_LIBROS + "/" + id, {

            method: "DELETE"

        })
        .then(() => {

            listarLibros();

        });

    }

}

// Limpiar formulario
function limpiarLibro() {

    document.getElementById("libroId").value = "";

    document.getElementById("titulo").value = "";

    document.getElementById("descripcionLibro").value = "";

    document.getElementById("autorLibro").value = "";

}
//==================== CATEGORÍAS ====================

const URL_CATEGORIAS = "http://localhost:8080/api/categorias";

listarCategorias();

// Listar categorías
function listarCategorias() {

    fetch(URL_CATEGORIAS)
        .then(res => res.json())
        .then(datos => {

            let filas = "";

            datos.forEach(categoria => {

                filas += `
                <tr>

                    <td>${categoria.id}</td>

                    <td>${categoria.nombre}</td>

                    <td>${categoria.descripcion}</td>

                    <td>

                        <button class="accion-editar"
                        onclick="editarCategoria(
                        ${categoria.id},
                        '${categoria.nombre}',
                        '${categoria.descripcion}'
                        )">

                        Editar

                        </button>

                        <button class="accion-eliminar"
                        onclick="eliminarCategoria(${categoria.id})">

                        Eliminar

                        </button>

                    </td>

                </tr>
                `;

            });

            document.getElementById("tablaCategorias").innerHTML = filas;

        });

}

// Guardar o actualizar
function guardarCategoria() {

    const id = document.getElementById("categoriaId").value;

    const categoria = {

        nombre: document.getElementById("nombreCategoria").value,

        descripcion: document.getElementById("descripcionCategoria").value

    };

    if (id == "") {

        fetch(URL_CATEGORIAS, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(categoria)

        })
        .then(() => {

            listarCategorias();
            limpiarCategoria();

        });

    } else {

        fetch(URL_CATEGORIAS + "/" + id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(categoria)

        })
        .then(() => {

            listarCategorias();
            limpiarCategoria();

        });

    }

}

// Editar
function editarCategoria(id, nombre, descripcion) {

    document.getElementById("categoriaId").value = id;

    document.getElementById("nombreCategoria").value = nombre;

    document.getElementById("descripcionCategoria").value = descripcion;

}

// Eliminar
function eliminarCategoria(id) {

    if (confirm("¿Desea eliminar esta categoría?")) {

        fetch(URL_CATEGORIAS + "/" + id, {

            method: "DELETE"

        })
        .then(() => {

            listarCategorias();

        });

    }

}

// Limpiar formulario
function limpiarCategoria() {

    document.getElementById("categoriaId").value = "";

    document.getElementById("nombreCategoria").value = "";

    document.getElementById("descripcionCategoria").value = "";

}