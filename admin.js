// admin.js — логика админ-панели

const ADMIN_ID = 'ab6cfad5-1825-4b4c-b294-0b129bc021d3';

// Проверка: админ?
function isAdmin(user) {
  return Boolean(user && user.id === ADMIN_ID);
}

// При загрузке — проверить, что пользователь админ
(function checkAdminAccess() {
  const session = readSessionFromCache();
  const user = session?.user;

  if (!isAdmin(user)) {
    // Не админ — редирект на index.html
    window.location.href = 'index.html';
    return;
  }

  // Админ — показать контент
  const content = document.getElementById('adminContent');
  if (content) content.hidden = false;
})();

// Кнопка назад
const accountBtn = document.getElementById('accountBtn');
if (accountBtn) {
  accountBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}