const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


const USD = 5.33
const EUR = 6.25
const GBP = 7.26

//Manipulando amount para receber somente números
amount.addEventListener("input", () => {

    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")

})

//Captando o evento de submit do formulário
form.onsubmit = (event) => {
    event.preventDefault()

    switch(currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

//Função para converter a moeda
function convertCurrency(amount, price, symbol){
    try {
        //Exibindo a cotação da moeda selecionada
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        //Calcula e exibe o total
        let total = amount * price

        if(isNaN(total)) {
            return alert("Por favor, digite um valor válido")
        }

        total = formatCurrencyBRL(total).replace("R$", "")

        result.textContent = `${total} Reais`

        footer.classList.add("show-result")

    } catch (error) {
        console.log(error)

        footer.classList.remove("show-result")
        alert("Não foi possível converter. Tente novamente mais tarde!")
    }
}

//Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value){
    //Converte para número para utilizar o toLocaleString para formatar no padrão BRL (R$00,00)
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}