const inputPrimeiro = document.getElementById('inputPrimeiro')
const inputSegundo = document.getElementById('inputSegundo')
const btnCalcular = document.getElementById('btnCalcular')
const resultados = document.getElementById('resultados')
const resultSoma = document.getElementById('resultSoma')
const resultSubt = document.getElementById('resultSubt')
const resultMult = document.getElementById('resultMult')
const resultDiv = document.getElementById('resultDiv')

btnCalcular.addEventListener('click', function() {
  const primeiro = parseFloat(inputPrimeiro.value)
  const segundo = parseFloat(inputSegundo.value)

  if (isNaN(primeiro) || isNaN(segundo)) {
    alert('Digite dois valores válidos!')
    return
  }

  resultSoma.textContent = primeiro + segundo
  resultSubt.textContent = primeiro - segundo
  resultMult.textContent = primeiro * segundo
  resultDiv.textContent = segundo !== 0 ? (primeiro / segundo).toFixed(2) : 'Divisão por zero!'

  resultados.classList.remove('escondido')
})
