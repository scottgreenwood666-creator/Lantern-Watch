const form = document.querySelector('form[data-answer]');
const msg = form.querySelector('.msg');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = form.entry.value.toUpperCase().replace(/\s+/g, '');
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  const hash = [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hash !== form.dataset.answer) { msg.textContent = 'Understanding remains incomplete.'; return; }
  try { localStorage.setItem('lw_entry', '1'); } catch (e) {}
  document.body.classList.add('leaving');
  setTimeout(() => location.assign(form.dataset.next), 800);
});
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
