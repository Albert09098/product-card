const subscribeForm = document.getElementById('subscribe-form');
const subEmailInput = document.getElementById('sub-email');

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault(); // Отменяем стандартную перезагрузку страницы

  if (subscribeForm.checkValidity()) {
    console.log({ email: subEmailInput.value });
    subscribeForm.reset();
  }
});

// --- УРОВЕНЬ 2: Модальное окно и регистрация ---
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modal = document.getElementById('register-modal');
const overlay = document.getElementById('overlay');
const registerForm = document.getElementById('register-form');

// Внешняя переменная для хранения данных пользователя
let user = null;

// Открытие модального окна
function openModal() {
  modal.classList.add('modal-showed');
  overlay.classList.add('modal-showed');
}

// Закрытие модального окна
function closeModal() {
  modal.classList.remove('modal-showed');
  overlay.classList.remove('modal-showed');
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal); // Закрытие по клику на тёмный фон

// Обработка формы регистрации
registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const password = registerForm.password.value;
  const confirmPassword = registerForm.confirmPassword.value;

  // Проверка валидности всех полей и совпадения паролей
  if (!registerForm.checkValidity() || password !== confirmPassword) {
    alert('Регистрация отклонена! Проверьте правильность заполнения полей и совпадение паролей.');
    return;
  }

  // Сохраняем данные пользователя во внешнюю переменную
  user = {
    firstName: registerForm.firstName.value,
    lastName: registerForm.lastName.value,
    birthDate: registerForm.birthDate.value,
    login: registerForm.login.value,
    password: password,
    createdOn: new Date()
  };

  console.log(user);
  registerForm.reset();
  closeModal();
});