(() => {
  'use strict';
  const input = document.getElementById('reading-text');
  const speed = document.getElementById('reading-speed');
  const clear = document.getElementById('clear-text');
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;
  const format = new Intl.NumberFormat('en-US');
  let pending;
  function update() {
    const text = input.value;
    let words = 0;
    if (segmenter) { for (const segment of segmenter.segment(text)) if (segment.isWordLike) words++; }
    else words = (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length;
    const characters = Array.from(text).length;
    const validSpeed = Number.isInteger(Number(speed.value)) && Number(speed.value) >= 50 && Number(speed.value) <= 1000;
    speed.setAttribute('aria-invalid', String(!validSpeed));
    document.getElementById('speed-error').hidden = validSpeed;
    const seconds = validSpeed ? Math.ceil(words / Number(speed.value) * 60) : 0;
    const minutes = Math.floor(seconds / 60), rest = seconds % 60;
    const readTime = !validSpeed ? '—' : minutes > 0 ? minutes + ' min' + (rest ? ' ' + rest + ' sec' : '') : seconds + ' sec';
    document.getElementById('reading-time').textContent = readTime;
    document.getElementById('word-count').textContent = format.format(words);
    document.getElementById('character-count').textContent = format.format(characters);
    document.getElementById('reading-status').textContent = format.format(words) + ' words. ' + format.format(characters) + ' characters. Estimated reading time: ' + readTime + '.';
    clear.disabled = text.length === 0;
  }
  input.addEventListener('input', () => { clearTimeout(pending); pending = setTimeout(update, 150); });
  speed.addEventListener('input', update);
  clear.addEventListener('click', () => { clearTimeout(pending); input.value = ''; update(); input.focus(); });
  update();
})();
