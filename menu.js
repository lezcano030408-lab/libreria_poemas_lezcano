const readline = require("readline");

const {
    agregarPoema,
    mostrarPoemas,
    editarPoema,
    eliminarPoema
} = require("./index");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu() {

    console.log(`
// ========= MENÚ =========

1️⃣  Agregar poema
2️⃣  Mostrar poemas
3️⃣  Editar poema
4️⃣  Eliminar poema
5️⃣  Salir

========================
`);

    rl.question("Seleccione una opción: ", (opcion) => {

        switch (opcion.toLowerCase()) {

            case "1":
            case "a":
            case "agregar":
                rl.question("Ingrese el título: ", (titulo) => {
                    rl.question("Ingrese el poema: ", (contenido) => {
                        agregarPoema(titulo, contenido);
                        menu();
                    });
                });
                break;

            case "2":
            case "m":
            case "mostrar":
                mostrarPoemas();
                menu();
                break;

            case "3":
            case "e":
            case "editar":
                rl.question("Ingrese el ID a editar: ", (id) => {
                    rl.question("Nuevo título: ", (titulo) => {
                        rl.question("Nuevo contenido: ", (contenido) => {
                            editarPoema(parseInt(id), titulo, contenido);
                            menu();
                        });
                    });
                });
                break;

            case "4":
            case "d":
            case "eliminar":
                rl.question("Ingrese el ID a eliminar: ", (id) => {
                    eliminarPoema(parseInt(id));
                    menu();
                });
                break;

            case "5":
            case "s":
            case "salir":
                console.log("👋 Hasta luego");
                rl.close();
                break;

            default:
                console.log("❌ Opción no válida");
                menu();
                break;
        }
    });
}

menu();