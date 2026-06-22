function login() {
    const c = document.getElementById("c").value;
    const s = document.getElementById("s").value;
    const resultado = document.getElementById("r");

    if (c === "ABCD1234" && s === "1234") {
        resultado.textContent = "ACESSO PERMITIDO";
    } else {
        resultado.textContent = "ACESSO NEGADO";
    }
}