const fs = require("fs"); //importamos libreria

const archivo = "./libreria_poemas/poemas.txt";

// Leer poemas
function leerPoemas() {
    try {

        if (!fs.existsSync(archivo)) { 
            fs.writeFileSync(archivo, "");
        }

        const data = fs.readFileSync(archivo, "utf-8");

        if (data === "") return [];

        return data.split("\n---\n");

    } catch (error) {
        console.log("❌ Error al leer:", error.message);
        return [];
    }
}

// Guardar poemas
function guardarPoemas(poemas) {
    try {
        fs.writeFileSync(archivo, poemas.join("\n---\n"));
    } catch (error) {
        console.log("❌ Error al guardar:", error.message);
    }
}

// Agregar poema
function agregarPoema(titulo, contenido) {
    try {

        if (!titulo.trim() || !contenido.trim()) {
            console.log("❌ El título y el poema no pueden estar vacíos");
            return;
        }

        let poemas = leerPoemas();

        let nuevoPoema = `TITULO: ${titulo}\nCONTENIDO: ${contenido}`;

        poemas.push(nuevoPoema);

        guardarPoemas(poemas);

        console.log("✅ Poema agregado correctamente");

    } catch (error) {
        console.log("❌ Error al agregar:", error.message);
    }
}

// Mostrar poemas
function mostrarPoemas() {
    try {

        let poemas = leerPoemas();

        console.log("\n📜 LISTA DE POEMAS:\n");

        if (poemas.length === 0) {
            console.log("No hay poemas guardados");
            return;
        }

        poemas.forEach((p, i) => {

            let partes = p.split("\n");

            let titulo = partes[0].replace("TITULO: ", "");
            let contenido = partes[1].replace("CONTENIDO: ", "");

            console.log(`ID ${i + 1}`);
            console.log(`Título: ${titulo}`);
            console.log("Poema:");
            console.log(contenido);
            console.log("----------------------");

        });

    } catch (error) {
        console.log("❌ Error al mostrar:", error.message);
    }
}

// Editar poema
function editarPoema(id, nuevoTitulo, nuevoContenido) {
    try {

        let poemas = leerPoemas();

        if (id < 1 || id > poemas.length) {
            console.log("❌ ID inválido");
            return;
        }

        if (!nuevoTitulo.trim() || !nuevoContenido.trim()) {
            console.log("❌ El título y el contenido no pueden estar vacíos");
            return;
        }

        poemas[id - 1] = `TITULO: ${nuevoTitulo}\nCONTENIDO: ${nuevoContenido}`;

        guardarPoemas(poemas);

        console.log("✏️ Poema editado correctamente");

    } catch (error) {
        console.log("❌ Error al editar:", error.message);
    }
}

// Eliminar poema
function eliminarPoema(id) {
    try {

        let poemas = leerPoemas();

        if (id < 1 || id > poemas.length) {
            console.log("❌ ID inválido");
            return;
        }

        poemas.splice(id - 1, 1);

        guardarPoemas(poemas);

        console.log("🗑️ Poema eliminado correctamente");

    } catch (error) {
        console.log("❌ Error al eliminar:", error.message);
    }
}

module.exports = {
    agregarPoema,
    mostrarPoemas,
    editarPoema,
    eliminarPoema
};