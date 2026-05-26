const inputAnoNascimento = document.getElementById('inputAnoNascimento')
const inputAnoAtual = document.getElementById('inputAnoAtual')
const btnCalcular = document.getElementById('btnCalcular')
const resultado = document.getElementById('resultado')
const textoIdade = document.getElementById('textoIdade')

btnCalcular.addEventListener('click', function() {
  const anoNascimento = parseInt(inputAnoNascimento.value)
  const anoAtual = parseInt(inputAnoAtual.value)

  if (isNaN(anoNascimento) || isNaN(anoAtual)) {
    alert('Digite o ano de nascimento e o ano atual!')
    return
  }

  if (anoNascimento > anoAtual) {
    alert('O ano de nascimento não pode ser maior que o ano atual!')
    return
  }

  const idade = anoAtual - anoNascimento

  textoIdade.textContent = 'Você tem ou fará ' + idade + ' anos neste ano.'
  resultado.classList.remove('escondido')
})
