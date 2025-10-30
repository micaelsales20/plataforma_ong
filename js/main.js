// main.js - máscaras simples e validação nativa
document.addEventListener('DOMContentLoaded', () => {

  function maskCPF(value) {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }

  function maskPhone(v) {
    const digits = v.replace(/\D/g, '');
    if (digits.length > 10) {
      return digits.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3').replace(/-$/, '');
  }

  function maskCEP(v) {
    return v.replace(/\D/g, '').replace(/(\d{5})(\d{1,3})/, '$1-$2').slice(0,9);
  }

  const cpfEl = document.querySelector('#cpf');
  const telEl = document.querySelector('#telefone');
  const cepEl = document.querySelector('#cep');

  if (cpfEl) cpfEl.addEventListener('input', e => { e.target.value = maskCPF(e.target.value); });
  if (telEl) telEl.addEventListener('input', e => { e.target.value = maskPhone(e.target.value); });
  if (cepEl) cepEl.addEventListener('input', e => { e.target.value = maskCEP(e.target.value); });

  const form = document.querySelector('#formCadastro');
  if (form) {
    form.addEventListener('submit', (evt) => {
      if (!form.checkValidity()) {
        evt.preventDefault();
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
      } else {
        evt.preventDefault();
        alert('Formulário válido! Submissão simulada (ainda sem backend).');
      }
    });
  }
});
