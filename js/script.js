const abas = document.querySelectorAll('.aba');
const paineis = document.querySelectorAll('.painel');

abas.forEach((aba) => {
  aba.addEventListener('click', () => {
    abas.forEach((item) => item.classList.remove('ativa'));
    paineis.forEach((painel) => painel.classList.remove('ativa'));

    aba.classList.add('ativa');
    const idAlvo = aba.dataset.aba;
    document.getElementById(idAlvo)?.classList.add('ativa');
  });
});