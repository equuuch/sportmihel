// ========================================================
// Логика личного кабинета и авторизации покупателей SportFuel
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Управление темой оформления
  const themeSwitchBtn = document.getElementById('themeSwitch');
  const THEME_KEY = 'site_theme_preference';

  if (localStorage.getItem(THEME_KEY) === 'dark') {
    document.body.classList.add('dark-mode');
  }

  if (themeSwitchBtn) {
    themeSwitchBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    });
  }

  // 2. Элементы интерфейса
  const authBox = document.getElementById('authBox');
  const profileCard = document.getElementById('profileCard');
  const profileUserName = document.getElementById('profileUserName');
  const profileUserEmail = document.getElementById('profileUserEmail');
  const accountLogoutBtn = document.getElementById('accountLogoutBtn');

  const btnTabLogin = document.getElementById('btnTabLogin');
  const btnTabRegister = document.getElementById('btnTabRegister');
  const formLogin = document.getElementById('formLogin');
  const formRegister = document.getElementById('formRegister');
  const authAlert = document.getElementById('authAlert');

  const linkToRegister = document.getElementById('linkToRegister');
  const linkToLogin = document.getElementById('linkToLogin');

  const loginEmailInput = document.getElementById('loginEmailInput');
  const loginPassInput = document.getElementById('loginPassInput');

  const regNameInput = document.getElementById('regNameInput');
  const regEmailInput = document.getElementById('regEmailInput');
  const regPassInput = document.getElementById('regPassInput');

  // Вспомогательные функции сообщений
  function showAlert(msg, type) {
    if (!authAlert) return;
    authAlert.className = `auth-alert is-visible auth-alert--${type}`;
    authAlert.innerHTML = msg;
  }

  function hideAlert() {
    if (!authAlert) return;
    authAlert.className = 'auth-alert';
    authAlert.innerHTML = '';
  }

  // Переключение вкладок Вход / Регистрация
  function showTab(tab) {
    hideAlert();
    if (tab === 'login') {
      if (btnTabLogin) btnTabLogin.classList.add('is-active');
      if (btnTabRegister) btnTabRegister.classList.remove('is-active');
      if (formLogin) formLogin.classList.add('is-active');
      if (formRegister) formRegister.classList.remove('is-active');
    } else {
      if (btnTabRegister) btnTabRegister.classList.add('is-active');
      if (btnTabLogin) btnTabLogin.classList.remove('is-active');
      if (formRegister) formRegister.classList.add('is-active');
      if (formLogin) formLogin.classList.remove('is-active');
    }
  }

  if (btnTabLogin) btnTabLogin.addEventListener('click', () => showTab('login'));
  if (btnTabRegister) btnTabRegister.addEventListener('click', () => showTab('register'));
  if (linkToRegister) linkToRegister.addEventListener('click', () => showTab('register'));
  if (linkToLogin) linkToLogin.addEventListener('click', () => showTab('login'));

  // Проверка сессии пользователя
  function renderAuthState() {
    const token = localStorage.getItem('jwt_token');
    const userStr = localStorage.getItem('auth_user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        if (profileUserName) profileUserName.textContent = user.name || 'Покупатель';
        if (profileUserEmail) profileUserEmail.textContent = user.email || '';
        if (profileCard) profileCard.style.display = 'block';
        if (authBox) authBox.style.display = 'none';
      } catch (e) {
        logoutUser();
      }
    } else {
      if (profileCard) profileCard.style.display = 'none';
      if (authBox) authBox.style.display = 'block';
    }
  }

  function logoutUser() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('auth_user');
    renderAuthState();
    showTab('login');
    showAlert('Вы успешно вышли из личного кабинета', 'info');
  }

  if (accountLogoutBtn) {
    accountLogoutBtn.addEventListener('click', logoutUser);
  }

  // Обработка входа (POST /login)
  if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideAlert();

      const loginAgree = document.getElementById('loginAgree');
      if (loginAgree && !loginAgree.checked) {
        showAlert('Для входа необходимо согласие на обработку персональных данных', 'danger');
        return;
      }

      const email = loginEmailInput ? loginEmailInput.value.trim() : '';
      const password = loginPassInput ? loginPassInput.value : '';

      try {
        const res = await fetch('/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.setItem('jwt_token', data.token);
          if (data.user) {
            localStorage.setItem('auth_user', JSON.stringify(data.user));
          }
          formLogin.reset();
          renderAuthState();
        } else {
          showAlert(data.message || 'Неверный логин или пароль', 'danger');
        }
      } catch (err) {
        showAlert('Не удалось связаться с сервером. Попробуйте позже.', 'danger');
      }
    });
  }

  // Обработка регистрации (POST /register)
  if (formRegister) {
    formRegister.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideAlert();

      const regAgree = document.getElementById('regAgree');
      if (regAgree && !regAgree.checked) {
        showAlert('Для регистрации необходимо подтвердить согласие на обработку персональных данных', 'danger');
        return;
      }

      const name = regNameInput ? regNameInput.value.trim() : '';
      const email = regEmailInput ? regEmailInput.value.trim() : '';
      const password = regPassInput ? regPassInput.value : '';

      try {
        const res = await fetch('/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (res.ok) {
          formRegister.reset();
          showTab('login');
          showAlert('Регистрация прошла успешно! Теперь вы можете войти.', 'success');
        } else {
          showAlert(data.message || 'Ошибка при регистрации', 'danger');
        }
      } catch (err) {
        showAlert('Не удалось связаться с сервером. Попробуйте позже.', 'danger');
      }
    });
  }

  // ==========================================
  // 3. Управление модальным окном согласия и баннером cookies
  // ==========================================
  const privacyModal = document.getElementById('privacyPolicyModal');
  const privacyCloseBtn = document.getElementById('privacyPolicyClose');
  const privacyBackdrop = document.getElementById('privacyPolicyBackdrop');
  const privacyConfirmBtn = document.getElementById('privacyPolicyConfirmBtn');
  const privacyTriggers = document.querySelectorAll('.open-privacy-policy');

  const cookieBanner = document.getElementById('cookieConsentBanner');
  const cookieAcceptBtn = document.getElementById('cookieAcceptBtn');
  const CONSENT_STORAGE_KEY = 'sportfuel_privacy_accepted';

  function openPrivacyModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (privacyModal) {
      privacyModal.classList.add('is-visible');
      privacyModal.setAttribute('aria-hidden', 'false');
    }
  }

  function closePrivacyModal() {
    if (privacyModal) {
      privacyModal.classList.remove('is-visible');
      privacyModal.setAttribute('aria-hidden', 'true');
    }
  }

  privacyTriggers.forEach(trigger => {
    trigger.addEventListener('click', openPrivacyModal);
  });

  if (privacyCloseBtn) privacyCloseBtn.addEventListener('click', closePrivacyModal);
  if (privacyBackdrop) privacyBackdrop.addEventListener('click', closePrivacyModal);

  if (privacyConfirmBtn) {
    privacyConfirmBtn.addEventListener('click', () => {
      closePrivacyModal();
      localStorage.setItem(CONSENT_STORAGE_KEY, 'true');
      if (cookieBanner) cookieBanner.classList.remove('is-active');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal && privacyModal.classList.contains('is-visible')) {
      closePrivacyModal();
    }
  });

  // Баннер согласия на сайте
  if (cookieBanner) {
    const isAccepted = localStorage.getItem(CONSENT_STORAGE_KEY) === 'true';
    if (!isAccepted) {
      setTimeout(() => {
        cookieBanner.classList.add('is-active');
      }, 500);
    }

    if (cookieAcceptBtn) {
      cookieAcceptBtn.addEventListener('click', () => {
        localStorage.setItem(CONSENT_STORAGE_KEY, 'true');
        cookieBanner.classList.remove('is-active');
      });
    }
  }

  // Инициализация при загрузке страницы
  renderAuthState();
});
