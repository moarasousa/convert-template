const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


//Manipulando amount para receber somente números
amount.addEventListener("input", () => {

    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")

})

//Captando o evento de submit do formulário
form.onsubmit = async (event) => {
    event.preventDefault()

   try {
        const currencyValue = currency.value
        const amountValue = amount.value
        const response = await fetch(`https://economia.awesomeapi.com.br/last/${currencyValue}-BRL`)
        const data = await response.json()

        let price
        let symbol

        switch (currencyValue) {
            case "USD":
                price = data.USDBRL.ask
                symbol = "US$"
                break
            case "EUR":
                price = data.EURBRL.ask
                symbol = "€"
                break
            case "GBP":
                price = data.GBPBRL.ask
                symbol = "£"
                break
            default:
                throw new Error("Moeda não suportada.")
        }
        
        // Chamando a função para exibir o resultado com os dados da API
        showResult(amountValue, price, symbol)

    } catch (error) {
        console.error("Erro ao buscar a cotação:", error)
        footer.classList.remove("show-result")
        alert("Não foi possível converter. Tente novamente mais tarde!")
    }
}

function showResult(amount, price, symbol){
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
}

// Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value){
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}