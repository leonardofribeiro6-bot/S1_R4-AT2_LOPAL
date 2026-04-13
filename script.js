let num = Number(prompt("Digite um número inteiro"));
if (isNaN(num)) {
    alert("você não digitou um número!")
}
else {
    if (num % 2 == 0) {
        alert("o " + num + " é um número par!")
    }
    else {
        alert("o " + num + " não é um número par.")
    }
}