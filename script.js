function responder(id) {
  const pergunta = document.getElementById(id);
  const reacao = document.getElementById(id.replace('q', 'r'));

  pergunta.classList.add('anim-out');
  setTimeout(() => {
    pergunta.classList.add('is-hidden');
    reacao.classList.remove('is-hidden');
    reacao.classList.add('anim-in');
  }, 280);
}

function avancar(screenId) {
  const atual = document.querySelector('.screen.is-active');
  atual.classList.remove('is-active');

  const proxima = document.getElementById(screenId);
  proxima.classList.add('is-active');

  const part = proxima.querySelector('.part:not(.is-hidden)');
  if (part) {
    part.classList.remove('anim-in');
    void part.offsetWidth; // força reflow para reiniciar animação
    part.classList.add('anim-in');
  }
}

// Botão aceitar
document.getElementById('btn-yes').addEventListener('click', () => {
  const thanks = document.getElementById('thanks');
  thanks.hidden = false;
  thanks.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Botão "Não" que foge
const btnNo = document.getElementById('btn-no');
let fugas = 0;

btnNo.addEventListener('mouseenter', fugir);
btnNo.addEventListener('click', fugir);

function fugir(e) {
  fugas++;

  const container = btnNo.closest('.part');
  const cr = container.getBoundingClientRect();
  const br = btnNo.getBoundingClientRect();

  const cx = br.left + br.width / 2;
  const cy = br.top + br.height / 2;
  const dx = cx - (e.clientX || cx);
  const dy = cy - (e.clientY || cy);
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;

  let novoLeft = btnNo.offsetLeft + (dx / dist) * 140;
  let novoTop  = btnNo.offsetTop  + (dy / dist) * 140;

  novoLeft = Math.max(0, Math.min(novoLeft, cr.width  - br.width));
  novoTop  = Math.max(0, Math.min(novoTop,  cr.height - br.height));

  btnNo.style.position = 'absolute';
  btnNo.style.left = novoLeft + 'px';
  btnNo.style.top  = novoTop  + 'px';

  if (fugas >= 3) btnNo.textContent = 'Para de tentar';
  if (fugas >= 6) {
    btnNo.style.opacity = '0';
    btnNo.style.pointerEvents = 'none';
  }
}
