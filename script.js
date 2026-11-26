const URL_API = "https://jsonplaceholder.typicode.com";

async function obtenerUsuarios() {
    const contenedor = document.getElementById("resultadoUsuarios");
    contenedor.innerHTML = "Cargando...";

    try {
        const respuesta = await fetch(URL_API + "/users");
        const usuarios = await respuesta.json();

        contenedor.innerHTML = "";
        for (let i = 0; i < usuarios.length; i++) {
            const usuario = usuarios[i];
            contenedor.innerHTML +=
                "<div class='item'>" +
                "<h3>" + usuario.id + ". " + usuario.name + "</h3>" +
                "<p>Email: " + usuario.email + "</p>" +
                "<p>Ciudad: " + usuario.address.city + "</p>" +
                "</div>";
        }
    } catch (error) {
        contenedor.innerHTML = "<p class='error'>Error al cargar los usuarios.</p>";
    }
}

async function obtenerPublicaciones() {
    const idUsuario = document.getElementById("idUsuario").value;
    const contenedor = document.getElementById("resultadoPublicaciones");
    contenedor.innerHTML = "Cargando...";

    try {
        const respuesta = await fetch(URL_API + "/posts?userId=" + idUsuario);
        const publicaciones = await respuesta.json();

        if (publicaciones.length === 0) {
            contenedor.innerHTML = "<p>Ese usuario no tiene publicaciones.</p>";
            return;
        }

        contenedor.innerHTML = "";
        for (let i = 0; i < publicaciones.length; i++) {
            const publicacion = publicaciones[i];
            contenedor.innerHTML +=
                "<div class='item'>" +
                "<h3>" + publicacion.title + "</h3>" +
                "<p>" + publicacion.body + "</p>" +
                "</div>";
        }
    } catch (error) {
        contenedor.innerHTML = "<p class='error'>Error al cargar las publicaciones.</p>";
    }
}

async function obtenerComentarios() {
    const idPublicacion = document.getElementById("idPublicacion").value;
    const contenedor = document.getElementById("resultadoComentarios");
    contenedor.innerHTML = "Cargando...";

    try {
        const respuesta = await fetch(URL_API + "/posts/" + idPublicacion + "/comments");
        const comentarios = await respuesta.json();

        if (comentarios.length === 0) {
            contenedor.innerHTML = "<p>Esa publicación no tiene comentarios.</p>";
            return;
        }

        contenedor.innerHTML = "";
        for (let i = 0; i < comentarios.length; i++) {
            const comentario = comentarios[i];
            contenedor.innerHTML +=
                "<div class='item'>" +
                "<h3>" + comentario.name + "</h3>" +
                "<p><em>" + comentario.email + "</em></p>" +
                "<p>" + comentario.body + "</p>" +
                "</div>";
        }
    } catch (error) {
        contenedor.innerHTML = "<p class='error'>Error al cargar los comentarios.</p>";
    }
}

async function crearPublicacion(evento) {
    evento.preventDefault();

    const titulo = document.getElementById("tituloPublicacion").value;
    const texto = document.getElementById("textoPublicacion").value;
    const contenedor = document.getElementById("resultadoCrearPublicacion");
    contenedor.innerHTML = "Enviando...";

    try {
        const respuesta = await fetch(URL_API + "/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: titulo,
                body: texto,
                userId: 1
            })
        });
        const nuevaPublicacion = await respuesta.json();

        contenedor.innerHTML =
            "<div class='item exito'>" +
            "<h3>Publicación creada (id " + nuevaPublicacion.id + ")</h3>" +
            "<p><strong>" + nuevaPublicacion.title + "</strong></p>" +
            "<p>" + nuevaPublicacion.body + "</p>" +
            "</div>";

        document.getElementById("formPublicacion").reset();
    } catch (error) {
        contenedor.innerHTML = "<p class='error'>Error al crear la publicación.</p>";
    }
}

async function crearComentario(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombreComentario").value;
    const email = document.getElementById("emailComentario").value;
    const texto = document.getElementById("textoComentario").value;
    const contenedor = document.getElementById("resultadoCrearComentario");
    contenedor.innerHTML = "Enviando...";

    try {
        const respuesta = await fetch(URL_API + "/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                postId: 1,
                name: nombre,
                email: email,
                body: texto
            })
        });
        const nuevoComentario = await respuesta.json();

        contenedor.innerHTML =
            "<div class='item exito'>" +
            "<h3>Comentario enviado (id " + nuevoComentario.id + ")</h3>" +
            "<p><strong>" + nuevoComentario.name + "</strong> - " + nuevoComentario.email + "</p>" +
            "<p>" + nuevoComentario.body + "</p>" +
            "</div>";

        document.getElementById("formComentario").reset();
    } catch (error) {
        contenedor.innerHTML = "<p class='error'>Error al enviar el comentario.</p>";
    }
}

document.getElementById("btnUsuarios").addEventListener("click", obtenerUsuarios);
document.getElementById("btnPublicaciones").addEventListener("click", obtenerPublicaciones);
document.getElementById("btnComentarios").addEventListener("click", obtenerComentarios);
document.getElementById("formPublicacion").addEventListener("submit", crearPublicacion);
document.getElementById("formComentario").addEventListener("submit", crearComentario);
