const $ = (id) => document.getElementById(id);
const clock = $('clock');
const minutes = $('minutes');
const toggle = $('toggle');
const timerStatus = $('timer-status');
let remaining = Number(minutes.value) * 60_000;
let deadline = null;
let interval;

function drawClock() {
  const seconds = Math.ceil(remaining / 1000);
  clock.textContent = [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

function stopTimer() {
  clearInterval(interval);
  deadline = null;
  toggle.textContent = remaining ? 'Продолжить' : 'Старт';
}

function tick() {
  remaining = Math.max(0, deadline - Date.now());
  drawClock();
  if (!remaining) {
    stopTimer();
    timerStatus.textContent = 'Время вышло.';
  }
}

function resetTimer() {
  remaining = minutes.validity.valid ? Number(minutes.value) * 60_000 : 0;
  stopTimer();
  toggle.textContent = 'Старт';
  timerStatus.textContent = '';
  drawClock();
}

$('timer').addEventListener('submit', (event) => {
  event.preventDefault();
  if (deadline !== null) {
    tick();
    stopTimer();
    return;
  }
  if (!remaining) resetTimer();
  deadline = Date.now() + remaining;
  timerStatus.textContent = '';
  toggle.textContent = 'Пауза';
  interval = setInterval(tick, 200);
});
$('reset').addEventListener('click', resetTimer);
minutes.addEventListener('input', resetTimer);

let expected;
let solved = 0;
let answered = false;
function newQuestion() {
  const first = 2 + Math.floor(Math.random() * 8);
  const second = 2 + Math.floor(Math.random() * 8);
  expected = first * second;
  answered = false;
  $('question').textContent = `${first} × ${second} = ?`;
  $('answer').value = '';
  $('math-status').textContent = '';
}
$('math').addEventListener('submit', (event) => {
  event.preventDefault();
  if (answered) return;
  if ($('answer').valueAsNumber !== expected) {
    $('math-status').textContent = 'Попробуйте ещё раз.';
    return;
  }
  answered = true;
  $('score').textContent = `Решено: ${++solved}`;
  $('math-status').textContent = 'Верно!';
});
$('skip').addEventListener('click', () => {
  newQuestion();
  $('answer').focus();
});
newQuestion();

const words = new Intl.Segmenter('ru', { granularity: 'word' });
const characters = new Intl.Segmenter('ru', { granularity: 'grapheme' });
const stats = () => {
  const text = $('copy').value;
  const count = Array.from(words.segment(text)).filter((part) => part.isWordLike).length;
  $('stats').textContent = `Слов: ${count} · Символов: ${Array.from(characters.segment(text)).length}`;
};
$('copy').addEventListener('input', stats);
stats();
