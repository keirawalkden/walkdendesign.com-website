document.querySelectorAll('.project-row').forEach(row => {
  const mobile = window.matchMedia("(max-width: 800px)");
  const cards = [...row.querySelectorAll('.card')];
  if (cards.length <= Math.min(row.dataset.visible, row.dataset.mobile || row.dataset.visible)) return;

  const controls = document.createElement('div');
  controls.className = 'row-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', row.previousElementSibling.textContent);
  row.setAttribute('aria-live', 'polite');
  const observer = new ResizeObserver(([entry]) => {
    row.style.setProperty('--image-center', entry.contentRect.height / 2 + 'px');
  });
  row.append(controls);

  function showCards() {
    const count = Number(mobile.matches && row.dataset.mobile || row.dataset.visible);
    controls.hidden = cards.length <= count;
    cards.forEach((card, i) => card.hidden = i >= count);
    observer.disconnect();
    observer.observe(cards[0].querySelector('.frame'));

  }

  for (const next of [false, true]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', next ? 'Next project' : 'Previous project');
    const icon = document.createElement('span');
    icon.className = next ? 'direction right' : 'direction left';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '↑';
    button.append(icon);
    button.addEventListener('click', () => {
      if (next) {
        cards.push(cards.shift());
        controls.before(cards.at(-1));
      } else {
        cards.unshift(cards.pop());
        row.prepend(cards[0]);
      }
      showCards();
    });
    controls.append(button);
  }
  if (row.dataset.mobile) mobile.addEventListener("change", showCards);
  showCards();
});
