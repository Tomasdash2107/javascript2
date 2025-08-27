let nota1 = 8;
let nota2 = 7;
let nota3 = 6;
let nota4 = 10;

let promedio1 = nota1 + nota3;
let promedio2 = nota2 + nota4;

function calcularPromedioHistoria1 (nota1, nota3) {
    return (nota1 + nota3) / 2;
}

function calcularPromedioHistoria2 (nota2, nota4) {
    return (nota2 + nota4) / 2;
}

let resultadosPromedios = {
    historia1: calcularPromedioHistoria1(nota1, nota3),
    historia2: calcularPromedioHistoria2(nota2, nota4)
};


// ...código existente...
console.log(resultadosPromedios);
// ...codigo existente...




let texto1 = "Hola que tal";
let texto2 = "y la investigacion del pancreas?";
let texto3 = "Dame una flauta de pan";


let cantidadCaracteresTexto1 = texto1.length;
let cantidadCaracteresTexto2 = texto2.length;
let cantidadCaracteresTexto3 = texto3.length;


// ...código existente...
console.log("Cantidad de caracteres en texto1:", cantidadCaracteresTexto1);
console.log("Cantidad de caracteres en texto2:", cantidadCaracteresTexto2);
console.log("Cantidad de caracteres en texto3:", cantidadCaracteresTexto3);
// ...codigo existente...




const alumnos = [
  { nombre: 'Juan Gomez', nota: 7 }, { nombre: 'Pedro Rodriguez', nota: 4 },
  { nombre: 'Roxana García', nota: 8 }, { nombre: 'Luciano Lopez', nota: 5 },
  { nombre: 'Fernanda Gimenez', nota: 6 }, { nombre: 'Florencia Martinez', nota: 10 },
  { nombre: 'Raul Sanchez', nota: 7 }, { nombre: 'Sandra Figueroa', nota: 8 }
];

let notas = [7,4,8,5,6,10,7,8];

let aprobados = notas.filter(nota => nota >= 7);
let desaprobados = notas.filter(nota => nota < 7);

let arrayAprobados = [];
let arrayDesaprobados = [];

for (let nota of notas) {
    if (nota >= 7) {
        arrayAprobados.push(nota);
    } else {
        arrayDesaprobados.push(nota);
    }
}

//...código existente...
console.log("Alumnos aprobados:", arrayAprobados);
console.log("Alumnos desaprobados:", arrayDesaprobados);
//...código existente...



const producto = {

id: 123,

nombre: "Auriculares inalámbricos",

precio: 120000,

stock: 25,

categoria: "Electrónica"

};

const { nombre, precio, stock } = producto;

// ...código existente...
console.log("Nombre del producto:", nombre);
console.log("Precio del producto:", precio);
console.log("Stock disponible:", stock);
// ...código existente...


