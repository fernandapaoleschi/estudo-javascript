const input = require('readline-sync');

let nota1 = Number(input.question("Digite a primeira nota: "));
let nota2 = Number(input.question("Digite a primeira nota: "));
let nota3 = Number(input.question("Digite a primeira nota: "));
let nota4 = Number(input.question("Digite a primeira nota: "));

function calculadoraDeMedia(nota1,nota2,nota3,nota4){
    let media = (nota1+nota2+nota3+nota4)/4;
    console.log("Média final: ", media);
}
calculadoraDeMedia(nota1,nota2,nota3,nota4);