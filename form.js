function verificarLista() {
    let valorSelecionado = document.querySelector("select").value
 
    if (valorSelecionado == "disabled") {
        document.querySelector(`input[name="texto"]`).disabled = true
 
        let paragrafo = document.querySelector("#msg")
        paragrafo.innerHTML = "O campo de text foi disabled"
 
 
        paragrafo.style.color = "white"
        paragrafo.style.backgroundColor = "red"
       
    } else {
        document.querySelector(`input[name="texto"]`).disabled = false
 
        let paragrafo = document.querySelector("#msg")
        paragrafo.innerHTML = "O campo de text foi enabled"
    
       
        paragrafo.style.color = "white"
        paragrafo.style.backgroundColor = "green"
 
 
    }
 
 
}