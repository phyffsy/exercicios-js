const inputNota1 = document.getElementById('inputNota1')
const inputNota2 = document.getElementById('inputNota2')
const inputNota3 = document.getElementById('inputNota3')
const btnCalcular = document.getElementById('btnCalcular')
const resultado = document.getElementById('resultado')
const textoResultado = document.getElementById('textoResultado')
const situacao = document.getElementById('situacao')

btnCalcular.addEventListener('click', function() {
  const nota1 = parseFloat(inputNota1.value)
  const nota2 = parseFloat(inputNota2.value)
  const nota3 = parseFloat(inputNota3.value)

  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    alert('Digite as três notas!')
    return
  }

  const media = (nota1 + nota2 + nota3) / 3

  textoResultado.textContent = 'A média final é: ' + media.toFixed(2)

  situacao.classList.remove('aprovado', 'reprovado', 'recuperacao')

  if (media >= 7) {
    situacao.textContent = '✅ Aprovado!'
    situacao.classList.add('aprovado')
  } else if (media >= 5) {
    situacao.textContent = '⚠️ Em recuperação'
    situacao.classList.add('recuperacao')
  } else {
    situacao.textContent = '❌ Reprovado'
    situacao.classList.add('reprovado')
  }

  resultado.classList.remove('escondido')
})
