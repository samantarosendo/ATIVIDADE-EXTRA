function verificar() {
    let n = Number(document.getElementById("n").value);

    document.getElementById("r").textContent =
        (n % 3 === 0 && n % 7 === 0)
            ? "É divisível por 3 e por 7"
            : "Não é divisível por 3 e por 7";
}