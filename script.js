(() => {
  const form = document.getElementById('entry-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const contactInput = document.getElementById('contact');
  const txidInput = document.getElementById('txid');
  const formMsg = document.getElementById('form-msg');
  const STORAGE_KEY = 'iphone_usdt_entries_qr';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const contact = contactInput.value.trim();
    const txid = txidInput.value.trim();
    if(!name || !email || !txid){ formMsg.textContent='Заполните все поля'; formMsg.style.color='red'; return; }
    const entries = JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');
    if(entries.some(x=>x.email===email)){ formMsg.textContent='Этот email уже зарегистрирован'; formMsg.style.color='red'; return; }
    entries.push({name,email,contact,txid,joinedAt:new Date().toISOString()});
    localStorage.setItem(STORAGE_KEY,JSON.stringify(entries));
    formMsg.textContent='Запись добавлена! Удачи! 🎉'; formMsg.style.color='green';
    form.reset();
  });
})();