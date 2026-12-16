const card = document.getElementById('link-preview-card');
const iframe = card.querySelector('iframe');
const links = document.querySelectorAll('a.preview-link');
let hoverTimeout;

links.forEach(link => {
  link.addEventListener('mouseenter', (e) => {
    hoverTimeout = setTimeout(() => {
      iframe.src = link.href;
      positionCard(e);
      card.classList.add('visible');
    }, 200);
  });

  link.addEventListener('mousemove', (e) => {
    if (card.classList.contains('visible')) {
      positionCard(e);
    }
  });

  link.addEventListener('mouseleave', () => {
    clearTimeout(hoverTimeout);
    card.classList.remove('visible');
    setTimeout(() => {
      if (!card.classList.contains('visible')) iframe.src = '';
    }, 200);
  });
});

function positionCard(e) {
  const offset = 15;
  let left = e.clientX + offset;
  let top = e.clientY + offset;

  if (left + card.offsetWidth > window.innerWidth) {
    left = e.clientX - card.offsetWidth - offset;
  }
  if (top + card.offsetHeight > window.innerHeight) {
    top = e.clientY - card.offsetHeight - offset;
  }

  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
}