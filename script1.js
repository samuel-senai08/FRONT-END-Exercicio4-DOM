document.getElementById("btnAdicionar").addEventListener("click", function() {
    let lista = document.querySelectorAll("#Lista li");
    document.getElementById("resultado").value = lista.length;
});