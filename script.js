// Employer slicer: show the tiles whose data-org lists the chosen filter
const chips = document.querySelectorAll('.chip');
const tiles = document.querySelectorAll('.tile');
chips.forEach((chip) => chip.addEventListener('click', () => {
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  tiles.forEach((t) => { t.hidden = !t.dataset.org.split(' ').includes(chip.dataset.filter); });
}));

// Career Gantt: tabs with arrow-key support
const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
});

// Copy the email address, with a visible and spoken confirmation
const note = document.querySelector('.copy-note');
document.querySelectorAll('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    note.textContent = 'Copied';
    clearTimeout(note.timer); note.timer = setTimeout(() => { note.textContent = ''; }, 2500);
  } catch {
    clearTimeout(note.timer); note.textContent = btn.dataset.copy; // clipboard blocked: show it so it can be copied by hand
  }
}));
