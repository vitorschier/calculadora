function somar(numero1, numero2) {
    return numero1 + numero2;
}

function subtrair(numero1, numero2) {
    return numero1 - numero2;
}

function multiplicar(numero1, numero2) {
    return numero1 * numero2;
}

function dividir(numero1, numero2) {
    return numero1 / numero2;
}

function resto(numero1, numero2) {
    return numero1 % numero2;
}

function elevar(base, expoente) {
    return Math.pow(base, expoente);
}

function raizQuadrada(numero) {
    return Math.sqrt(numero);
}

var menu = "--- CALCULADORA ---\n1 - Soma\n2 - Subtracao\n3 - Multiplicacao\n4 - Divisao\n5 - Resto da divisao\n6 - Potenciação\n7 - Raiz quadrada\n0 - Sair\n\nEscolha uma opcao:";

var opcao = -1;
var numero1;
var numero2;

while (opcao != 0) {
    opcao = Number(prompt(menu));

    if (opcao == 1) {
        numero1 = Number(prompt("Digite o primeiro numero:"));
        numero2 = Number(prompt("Digite o segundo numero:"));
        alert("Resultado: " + somar(numero1, numero2));
    } else if (opcao == 2) {
        numero1 = Number(prompt("Digite o primeiro numero:"));
        numero2 = Number(prompt("Digite o segundo numero:"));
        alert("Resultado: " + subtrair(numero1, numero2));
    } else if (opcao == 3) {
        numero1 = Number(prompt("Digite o primeiro numero:"));
        numero2 = Number(prompt("Digite o segundo numero:"));
        alert("Resultado: " + multiplicar(numero1, numero2));
    } else if (opcao == 4) {
        numero1 = Number(prompt("Digite o primeiro numero:"));
        numero2 = Number(prompt("Digite o segundo numero:"));
        if (numero2 == 0) {
            alert("Erro: nao existe divisao por zero!");
        } else {
            alert("Resultado: " + dividir(numero1, numero2));
        }
    } else if (opcao == 5) {
        numero1 = Number(prompt("Digite o primeiro numero:"));
        numero2 = Number(prompt("Digite o segundo numero:"));
        if (numero2 == 0) {
            alert("Erro: nao existe divisao por zero!");
        } else {
            alert("Resto: " + resto(numero1, numero2));
        }
    } else if (opcao == 6) {
        numero1 = Number(prompt("Digite a base:"));
        numero2 = Number(prompt("Digite o expoente:"));
        alert("Resultado: " + elevar(numero1, numero2));
    } else if (opcao == 7) {
        numero1 = Number(prompt("Digite o numero:"));
        if (numero1 < 0) {
            alert("Erro: nao existe raiz quadrada de numero negativo!");
        } else {
            alert("Resultado: " + raizQuadrada(numero1));
        }
    } else if (opcao == 0) {
        alert("Programa encerrado.");
    } else {
        alert("Opcao invalida!");
    }
}