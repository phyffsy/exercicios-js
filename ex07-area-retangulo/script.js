const inputBase = document.getElementById('inputBase')
const inputAltura = document.getElementById('inputAltura')
const btnCalcular = document.getElementById('btnCalcular')
const resultado = document.getElementById('resultado')
const valorArea = document.getElementById('valorArea')

btnCalcular.addEventListener('click', function() {
  const base = parseFloat(inputBase.value)
  const altura = parseFloat(inputAltura.value)

  if (isNaN(base) || isNaN(altura)) {
    alert('Digite a base e a altura!')
    return
  }

  if (base <= 0 || altura <= 0) {
    alert('Os valores precisam ser maiores que zero!')
    return
  }

  const area = base * altura

  valorArea.textContent = area.toFixed(2) + ' cm²'
  resultado.classList.remove('escondido')
})
