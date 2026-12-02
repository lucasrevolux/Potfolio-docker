const themeToggle = document.querySelector('#themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const light = document.body.classList.contains('light');
  themeToggle.innerHTML = `${light ? '☀' : '◐'} <span>${light ? 'Claro' : 'Tema'}</span>`;
  localStorage.setItem('portfolio-theme', light ? 'light' : 'dark');
});
if (localStorage.getItem('portfolio-theme') === 'light') {
  document.body.classList.add('light');
  themeToggle.innerHTML = '☀ <span>Claro</span>';
}

const filters = [...document.querySelectorAll('.filter')];
const skillCards = [...document.querySelectorAll('.skill-card')];
const filterFeedback = document.querySelector('#filterFeedback');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  let count = 0;
  skillCards.forEach(card => {
    const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
    card.hidden = !visible;
    if (visible) count++;
  });
  filterFeedback.textContent = button.dataset.filter === 'all'
    ? `Exibindo todas as ${count} habilidades.`
    : `${count} habilidade(s) nesta categoria.`;
}));

document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');
const messagesList = document.querySelector('#messagesList');

async function loadMessages() {
  messagesList.innerHTML = '<p class="empty-state">Carregando mensagens...</p>';
  try {
    const response = await fetch('/api/messages');
    if (!response.ok) throw new Error('Não foi possível consultar a API.');
    const messages = await response.json();
    if (!messages.length) {
      messagesList.innerHTML = '<p class="empty-state">Ainda não há mensagens. Seja a primeira pessoa a testar o formulário. ✨</p>';
      return;
    }
    messagesList.innerHTML = messages.map(message => `
      <article class="message-card">
        <time>${new Date(message.created_at).toLocaleDateString('pt-BR')}</time>
        <strong>${escapeHtml(message.name)}</strong>
        <p>${escapeHtml(message.message)}</p>
      </article>`).join('');
  } catch (error) {
    messagesList.innerHTML = '<p class="empty-state">API indisponível. Confira se os serviços do projeto estão rodando.</p>';
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  formStatus.className = 'form-status';
  formStatus.textContent = 'Enviando...';
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Não foi possível enviar.');
    form.reset();
    formStatus.textContent = 'Mensagem salva no banco de dados. Obrigado por testar! ✓';
    await loadMessages();
  } catch (error) {
    formStatus.className = 'form-status error';
    formStatus.textContent = `${error.message} Confira se o backend e o banco estão ativos.`;
  } finally {
    button.disabled = false;
  }
});
document.querySelector('#refreshMessages').addEventListener('click', loadMessages);
loadMessages();
