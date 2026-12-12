const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectDevice(tab, focus = false) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDevice(tab));
  tab.addEventListener('keydown', event => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      selectDevice(tabs[event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + 1) % tabs.length], true);
    }
  });
});
const dialog = document.getElementById('lightbox');
const image = document.getElementById('large-shot');
const caption = document.getElementById('shot-caption');
let activeShots = [], current = 0, opener;
function showShot(index) {
  current = (index + activeShots.length) % activeShots.length;
  const shot = activeShots[current];
  image.src = shot.dataset.image;
  image.alt = shot.querySelector('img').alt;
  caption.textContent = image.alt;
}
document.querySelectorAll('.shot').forEach(shot => {
  shot.addEventListener('click', () => {
    opener = shot;
    activeShots = [...shot.closest('.gallery').querySelectorAll('.shot')];
    showShot(activeShots.indexOf(shot));
    dialog.showModal();
  });
});
document.querySelector('.close-modal').addEventListener('click', () => dialog.close());
document.querySelector('.previous-modal').addEventListener('click', () => showShot(current - 1));
document.querySelector('.next-modal').addEventListener('click', () => showShot(current + 1));
dialog.addEventListener('close', () => opener?.focus());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showShot(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
