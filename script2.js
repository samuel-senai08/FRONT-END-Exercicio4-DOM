document.getElementById("btnAdicionar").addEventListener("click", function() {

    let cursoDigitado = document.getElementById("NovaTecnologia").value;

    let novoItem = document.createElement("li");

    novoItem.textContent = cursoDigitado;

    document.getElementById("Lista").appendChild(novoItem); 
    

});

