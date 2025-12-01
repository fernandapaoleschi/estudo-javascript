const input = require('readline-sync');

let n1 = Number(input.question("Digite o numero 1: "));
let n2 = Number(input.question("Digite o numero 2: "));
let n3 = Number(input.question("Digite o numero 3: "));
let n4 = Number(input.question("Digite o numero 4: "));

function calculadoraDeDiferença(n1,n2,n3,n4){
    let calculo = (n1 * n2) - (n3 * n4);
    console.log("O resultado é: ", calculo);
}
calculadoraDeDiferença(n1,n2,n3,n4)