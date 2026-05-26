const numeroContador = document.getElementById('numeroContador')
const btnAumentar = document.getElementById('btnAumentar')
const btnDiminuir = document.getElementById('btnDiminuir')
const btnZerar = document.getElementById('btnZerar')

let contador = 0

function atualizarTela() {
  numeroContador.textContent = contador

  numeroContador.classList.remove('negativo', 'zero')

  if (contador < 0) {
    numeroContador.classList.add('negativo')
  } else if (contador === 0) {
    numeroContador.classList.add('zero')
  }
}

btnAumentar.addEventListener('click', function() {
  contador++
  atualizarTela()
})

btnDiminuir.addEventListener('click', function() {
  contador--
  atualizarTela()
})

btnZerar.addEventListener('click', function() {
  contador = 0
  atualizarTela()
})

atualizarTela()
