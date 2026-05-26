const inputReais = document.getElementById('inputReais')
const inputCotacao = document.getElementById('inputCotacao')
const btnConverter = document.getElementById('btnConverter')
const resultado = document.getElementById('resultado')
const valorDolar = document.getElementById('valorDolar')

btnConverter.addEventListener('click', function() {
  const reais = parseFloat(inputReais.value)
  const cotacao = parseFloat(inputCotacao.value)

  if (isNaN(reais) || isNaN(cotacao)) {
    alert('Digite o valor em reais e a cotação do dólar!')
    return
  }

  if (cotacao <= 0) {
    alert('A cotação precisa ser maior que zero!')
    return
  }

  const dolar = reais / cotacao

  valorDolar.textContent = '$ ' + dolar.toFixed(2)
  resultado.classList.remove('escondido')
})
