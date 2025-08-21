const campos = document.querySelectorAll('.caixa-menor, .caixa-maior');
const botao = document.querySelector('.envio');

botao.addEventListener('click', function (event) {
  event.preventDefault();

  campos.forEach(campo => {
    const erro = campo.nextElementSibling;

    if (campo.value.trim() === '') {
      campo.classList.add('error');
      campo.classList.remove('correto');
      if (erro) erro.style.display = 'block';
    } else {
      campo.classList.remove('error');
      campo.classList.add('correto');
      if (erro) erro.style.display = 'none';
    }
  });
});

caixas.forEach(verificarinput);
verificarinput(gcaixa);