function mostrarSecao(secaoId) {
  const secoes = document.querySelectorAll('.secao');
  secoes.forEach(secao => secao.classList.remove('ativa'));

  const secaoSelecionada = document.getElementById(secaoId);
  secaoSelecionada.classList.add('ativa');
}

const form = document.getElementById('contactForm');
    const result = document.getElementById('result');

    form.addEventListener('submit', function(event) {
      event.preventDefault(); // impede envio real

      // Limpa mensagens anteriores
      document.getElementById('nameError').textContent = '';
      document.getElementById('emailError').textContent = '';
      document.getElementById('messageError').textContent = '';
      result.textContent = '';

      let valid = true;

      // Validação do nome
      const name = document.getElementById('name').value.trim();
      if (name === '') {
        document.getElementById('nameError').textContent = 'O nome é obrigatório.';
        valid = false;
      }

      // Validação do e-mail
      const email = document.getElementById('email').value.trim();
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (email === '') {
        document.getElementById('emailError').textContent = 'O e-mail é obrigatório.';
        valid = false;
      } else if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Digite um e-mail válido.';
        valid = false;
      }

      // Validação da mensagem
      const message = document.getElementById('message').value.trim();
      if (message === '') {
        document.getElementById('messageError').textContent = 'A mensagem é obrigatória.';
        valid = false;
      }

      // Simulação de envio
      if (valid) {
        result.textContent = 'Mensagem enviada com sucesso! (Simulação)';
        form.reset();
      }
    });