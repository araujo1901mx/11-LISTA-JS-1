/**** Escreva o código abaixo 👇******/


function somar(){

a = 5

b = 3

return a + b

}

console.log(somar())


function multiplicar(a, b){

a = 5

b = 3

return a * b

}

console.log(multiplicar())



function dividir(a, b){

if (b === 0){

return "Não é possível dividir por zero"

} else {

return a / b

}

}

console.log(dividir(10, 2))

console.log(dividir(8, 0))





function calcularMedia(nota1, nota2, nota3, nota4){

const soma = nota1 + nota2 + nota3 + nota4

const media = soma / calcularMedia.length

return media

}

console.log(calcularMedia(7, 8, 9, 6))





function elevarPotencia(base, expoente){

return Math.pow(base, expoente)

}

console.log(elevarPotencia(2, 3))





function calcularAreaRetangulo(largura, altura){

largura = 5

altura = 10

return largura * altura

}

console.log(calcularAreaRetangulo())





function verificarParOuImpar(numero){

numero = 3

if (numero % 2 === 0){

return "Par"

} else {

return "Ímpar"

}

}

console.log(verificarParOuImpar())





function calcularRaizQuadrada(numero){

numero = 16

return Math.sqrt(numero)

}

console.log(calcularRaizQuadrada())



function calcularHipotenusa(cateto1, cateto2){

cateto1 = 3

cateto2 = 4

return Math.sqrt(Math.pow(cateto1, 2) + Math.pow(cateto2, 2))

}

console.log(calcularHipotenusa())


/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
