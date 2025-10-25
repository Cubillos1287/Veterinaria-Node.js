
const { registrar, leer } = require("./operaciones");


const comando = process.argv[2];


if (comando === "registrar") {

  const nombre = process.argv[3];
  const edad = process.argv[4];
  const tipo = process.argv[5];
  const color = process.argv[6];
  const enfermedad = process.argv[7];

  registrar(nombre, edad, tipo, color, enfermedad);
} else if (comando === "leer") {
  leer();
} else {
  console.log("Comando no válido. Usa:");
  console.log("node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>");
  console.log("node index.js leer");
}

