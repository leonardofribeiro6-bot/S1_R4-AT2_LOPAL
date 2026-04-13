let valorCompra = Number(prompt("Digite o valor de sua compra"));
let valorDescontado = valorCompra * 0.02;
let valorFinal = valorCompra - valorDescontado;

if (isNaN(valorCompra)){ 
    alert("você não digitou um número, pelo amor de Deus né!")
}
else{
    if(valorCompra >= 150){
        alert("o valor descontado é igual a " + valorDescontado.toFixed(2) + ", sendo assim, o valor final de sua compra é " + valorFinal.toFixed(2) + "reais!")
    }
    else{
         alert("parabéns! você ganhou " + valorDescontado.toFixed(2) + " reais de cashback! e o valor final de sua compra é " + valorCompra)
    }
}