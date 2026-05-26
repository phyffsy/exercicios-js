const inputNome = document.getElementById('inputNome')
const btnConfirmar = document.getElementById('btnConfirmar')
const mensagem = document.getElementById('mensagem')

btnConfirmar.addEventListener('click', function() {
  const nome = inputNome.value.trim()

  if (nome === '') {
    mensagem.textContent = 'Por favor, digite seu nome!'
    mensagem.style.color = '#e94560'
    mensagem.classList.remove('escondido')
    return
  }

  mensagem.textContent = 'Seja bem-vindo ' + nome
  mensagem.style.color = '#4ecca3'
  mensagem.classList.remove('escondido')
})

inputNome.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    btnConfirmar.click()
  }
})
