const CONFIG = {
  whatsappNumber: '5584999877743',
};

function onlyDigits(value) {
  return String(value || '').replace(/\D+/g, '');
}

function buildWhatsappUrl(message) {
  const base = `https://wa.me/${CONFIG.whatsappNumber}`;
  const text = encodeURIComponent(message);
  return `${base}?text=${text}`;
}

function buildLeadMessage({ nome, whatsapp, cidade }) {
  const lines = [
    'Olá! Gostaria de solicitar um orçamento de energia solar.',
    '',
    `Nome: ${nome}`,
    `WhatsApp: ${whatsapp}`,
    `Cidade: ${cidade}`,
  ];

  return lines.join('\n');
}

function setupSmoothScroll() {
  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const targetId = el.getAttribute('data-scroll-to');
      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function setupWhatsappCtas() {
  const whatsCta = document.getElementById('whatsCta');
  const whatsFloat = document.getElementById('whatsFloat');

  const defaultMsg = 'Olá! Quero uma simulação/orçamento de energia solar.';
  const url = buildWhatsappUrl(defaultMsg);

  [whatsCta, whatsFloat].forEach((btn) => {
    if (!btn) return;
    btn.setAttribute('href', url);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}

function setupForm() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  const whatsappInput = document.getElementById('whatsapp');
  if (whatsappInput) {
    whatsappInput.addEventListener('input', () => {
      const digits = onlyDigits(whatsappInput.value);
      whatsappInput.value = digits;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const nome = String(data.get('nome') || '').trim();
    const whatsapp = String(data.get('whatsapp') || '').trim();
    const cidade = String(data.get('cidade') || '').trim();

    if (!nome || !whatsapp || !cidade) return;

    const msg = buildLeadMessage({ nome, whatsapp, cidade });
    const url = buildWhatsappUrl(msg);

    window.open(url, '_blank', 'noopener,noreferrer');
    form.reset();
  });
}

function setupYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

setupSmoothScroll();
setupWhatsappCtas();
setupForm();
setupYear();
