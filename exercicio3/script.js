function calc() {
    let c = Number(document.getElementById("c").value);
    let p = 0;

    if (c < 10) {
        p = 0.7;
    } else if (c <= 30) {
        p = 0.5;
    } else if (c <= 50) {
        p = 0.4;
    } else {
        p = 0.3;
    }

    let precoVenda = c * (1 + p);

    document.getElementById("r").textContent =
        "Preço de venda: R$ " + precoVenda.toFixed(2);
}