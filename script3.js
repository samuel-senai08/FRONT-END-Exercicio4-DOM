const lista = document.querySelectorAll('#minhaLista li');
        const campo = document.getElementById('resultado');

        document.getElementById('btnPrimeiro').addEventListener('click', () => {
            if (lista.length) campo.value = lista[0].textContent;
            else campo.value = '';
        });

        document.getElementById('btnUltimo').addEventListener('click', () => {
            if (lista.length) campo.value = lista[lista.length - 1].textContent;
            else campo.value = '';
        });