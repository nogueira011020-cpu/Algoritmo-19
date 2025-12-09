// validação dos valores
    if (comprimento <= 0 || largura <= 0) {
        return "Valores inválidos! Ambos devem ser maiores que zero.";
    }
// cálculo da área
    return comprimento * largura;{
        
    }

var comp = Number(prompt("Digite o comprimento (m):"));
var larg = Number(prompt("Digite a largura (m):"));
var resultado = metroquadrado(comp, larg);
document.writeln("Comprimento: " + comp + "<br>");
document.writeln("Largura: " + larg + "<br>");
document.writeln("Resultado: " + resultado);