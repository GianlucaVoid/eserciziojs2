const titolo = document.getElementById('title')

titolo.innerText = 'Ciao come stai'
titolo.style.color = 'blue'

const paragrafo = document.getElementsByClassName('descrizione')[0]

//console.log(paragrafo.innerText) per mostrare la frase scritta nel dome

paragrafo.innerText = paragrafo.innerText + ' testo aggiunto con javascript'

const nuovoParagrafo = document.createElement('p');
nuovoParagrafo.innerText = 'sono un nuovo paragrafo';
document.body.appendChild(nuovoParagrafo)

//appendChild stampa sul dome solamente se seguito da un elemento (no stringhe)

const bottonePrimo = document.getElementById('changeTitleBtn');
bottonePrimo.addEventListener('click', function () {
    if (titolo.innerText == 'Ciao come stai') {
        titolo.innerText = 'Titolo cambiato cliccando il bottone'
    }
    else {
        titolo.innerText = 'Ciao come stai'
    }

}
)

