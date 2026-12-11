const numbers = document.querySelectorAll('.count strong');
const clock = document.querySelector('.count');
const wedding = Date.parse('2027-03-21T08:00:00+07:00');
function tick() {
 const seconds = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
 const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
 numbers.forEach((el, i) => { el.textContent = String(values[i]).padStart(2,'0'); });
}
tick();
clock.hidden = false;
setInterval(tick,1000);
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
 for (const link of document.querySelectorAll('.photos a')) {
  link.addEventListener('click', event => {
   if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   const photo = dialog.querySelector('img');
   photo.src = link.href;
   photo.alt = link.querySelector('img').alt;
   dialog.showModal();
  });
 }
 dialog.querySelector('button').addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
}
