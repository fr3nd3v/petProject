const form = document.getElementById('form');
const nickname = document.getElementById('nickname');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (nickname.value.trim().length < 2) {
    nickname.setCustomValidity('Введите не меньше двух символов.');
    nickname.reportValidity();
    return;
  }
  feedback.textContent = 'Поля заполнены правильно.';
});
form.addEventListener('input', () => {
  nickname.setCustomValidity('');
  feedback.textContent = '';
});
