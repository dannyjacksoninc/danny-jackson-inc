(() => {
  'use strict';
  const display = document.getElementById('clock-value');
  const state = document.getElementById('clock-state');
  const toggle = document.getElementById('timer-toggle');
  const minutes = document.getElementById('minutes');
  const ring = document.getElementById('clock-progress');
  const presets = [...document.querySelectorAll('[data-minutes]')];
  const circumference = 2 * Math.PI * 130;
  let total = 25 * 60 * 1000, remaining = total, running = false, deadline = 0;
  function render() {
    const seconds = Math.ceil(remaining / 1000);
    const text = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
    display.textContent = text;
    ring.style.strokeDashoffset = String(circumference * (1 - remaining / total));
    document.title = running ? text + ' — Just Focus' : 'Just Focus — Danny Jackson Inc.';
  }
  function configure(value) {
    if (!Number.isInteger(value) || value < 1 || value > 180) return false;
    running = false; total = value * 60000; remaining = total; minutes.value = String(value);
    toggle.textContent = 'Start focusing'; state.textContent = 'Ready when you are.';
    minutes.setAttribute('aria-invalid', 'false');
    presets.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.minutes) === value)));
    render(); return true;
  }
  function tick() {
    if (!running) return;
    remaining = Math.max(0, deadline - Date.now());
    if (remaining <= 0) {
      running = false; toggle.textContent = 'Start again';
      state.textContent = 'Time’s up. Take a breath.';
    }
    render();
  }
  toggle.addEventListener('click', () => {
    if (running) {
      tick(); running = false; toggle.textContent = remaining > 0 ? 'Keep going' : 'Start again';
      if (remaining > 0) state.textContent = 'Paused. Take your time.';
    } else {
      if (!Number.isInteger(Number(minutes.value)) || Number(minutes.value) < 1 || Number(minutes.value) > 180) {
        minutes.setAttribute('aria-invalid', 'true'); state.textContent = 'Choose a whole number from 1 to 180 minutes.'; minutes.focus(); return;
      }
      if (remaining <= 0) remaining = total;
      deadline = Date.now() + remaining; running = true;
      toggle.textContent = 'Pause'; state.textContent = 'Just this one thing.';
    }
    render();
  });
  document.getElementById('timer-reset').addEventListener('click', () => configure(total / 60000));
  presets.forEach(button => button.addEventListener('click', () => configure(Number(button.dataset.minutes))));
  minutes.addEventListener('change', () => {
    if (!configure(Number(minutes.value))) {
      minutes.setAttribute('aria-invalid', 'true'); state.textContent = 'Choose a whole number from 1 to 180 minutes.';
    }
  });
  document.addEventListener('visibilitychange', tick);
  window.setInterval(tick, 200);
  render();
})();
