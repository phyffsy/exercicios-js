const inputCelsius = document.getElementById('inputCelsius')
const btnConverter = document.getElementById('btnConverter')
const resultado = document.getElementById('resultado')
const valorFahrenheit = document.getElementById('valorFahrenheit')

btnConverter.addEventListener('click', function() {
  const celsius = parseFloat(inputCelsius.value)

  if (isNaN(celsius)) {
    alert('Digite uma temperatura válida!')
    return
  }

  const fahrenheit = (celsius * 9 / 5) + 32

  valorFahrenheit.textContent = fahrenheit.toFixed(1) + ' °F'
  resultado.classList.remove('escondido')
})

inputCelsius.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    btnConverter.click()
  }
})
