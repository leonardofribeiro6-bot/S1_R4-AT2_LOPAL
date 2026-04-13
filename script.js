let altura = Number(prompt("Digite a sua altura em metros(exemplo: 1.70)"))
if (isNaN(altura)) {
    alert("digite um valor numérico")
}
else {
    if (altura >= 1.40) {
        alert("você pode entrar no brinquedo!")
    }
    else {
        alert("você não pode entrar no brinquedo...")
    }
}
