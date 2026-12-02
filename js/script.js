// оборачиваем код в самовызывающуюся функцию (IIFE) для изоляции переменных
(function () {
  'use strict'; // включаем строгий режим

  // 1. функция управления темой (светлая / темная)
  function setupThemeToggle() {
    const switchBtn = document.getElementById('themeSwitch'); // кнопка смены темы
    const THEME_KEY = 'site_theme_preference'; // ключ в памяти браузера

    // проверяем сохраненную тему в localStorage
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.add('dark-mode'); // включаем темную тему при загрузке
    }

    if (switchBtn) {
      // вешаем клик на переключатель
      switchBtn.addEventListener('click', function () {
        // переключаем класс dark-mode на body
        const isDark = document.body.classList.toggle('dark-mode');
        // сохраняем состояние в память (dark или light)
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
      });
    }
  }

  // 2. функция мобильной навигации (бургер)
  function setupMobileNavigation() {
    const burger = document.getElementById('burgerToggle'); // кнопка бургера
    const drawer = document.getElementById('mobileDrawer'); // выкатное меню
    const overlay = document.getElementById('drawerOverlay'); // полупрозрачный фон
    const navLinks = drawer ? drawer.querySelectorAll('.nav-drawer__link, .nav-drawer__cta') : []; // ссылки в меню

    // функция скрытия мобильного меню
    function hideMenu() {
      if (burger && drawer) {
        burger.classList.remove('is-active'); // возвращаем бургер из крестика
        burger.setAttribute('aria-expanded', 'false'); // доступность: закрыто
        drawer.classList.remove('is-open'); // прячем панель меню
      }
    }

    if (burger && drawer) {
      // клик по бургеру открывает или закрывает меню
      burger.addEventListener('click', function () {
        const isOpen = drawer.classList.toggle('is-open'); // переключаем класс панели
        burger.classList.toggle('is-active', isOpen); // переключаем крестик
        burger.setAttribute('aria-expanded', String(isOpen)); // обновляем aria-атрибут
      });

      // закрытие меню при клике на оверлей
      if (overlay) {
        overlay.addEventListener('click', hideMenu);
      }

      // закрытие меню при клике на любую ссылку в нем
      navLinks.forEach(function (link) {
        link.addEventListener('click', hideMenu);
      });
    }
  }

  // 3. функция модального окна заявки
  function setupFeedbackModal() {
    const modal = document.getElementById('appModal'); // контейнер модального окна
    const backdrop = document.getElementById('appModalBackdrop'); // темный фон за модалкой
    const closeBtn = document.getElementById('appModalClose'); // крестик закрытия
    const openTriggers = document.querySelectorAll('.open-modal-trigger'); // кнопки открытия
    const modalForm = document.getElementById('appModalForm'); // форма внутри окна

    // функция открытия модального окна
    function showModal() {
      if (modal) {
        modal.classList.add('is-visible'); // показываем окно
        modal.setAttribute('aria-hidden', 'false'); // доступность: видно
      }
    }

    // функция закрытия модального окна
    function hideModal() {
      if (modal) {
        modal.classList.remove('is-visible'); // скрываем окно
        modal.setAttribute('aria-hidden', 'true'); // доступность: скрыто
      }
    }

    // вешаем открытие на все кнопки вызова
    openTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault(); // отменяем скачок скролла по ссылке
        showModal(); // открываем модалку
      });
    });

    // клик по крестику закрывает окно
    if (closeBtn) {
      closeBtn.addEventListener('click', hideModal);
    }

    // клик мимо окна по затемненному фону
    if (backdrop) {
      backdrop.addEventListener('click', hideModal);
    }

    // закрытие по нажатию клавиши Escape
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-visible')) {
        hideModal(); // закрываем, если модалка открыта
      }
    });

    // отправка формы заявки
    if (modalForm) {
      modalForm.addEventListener('submit', function (e) {
        e.preventDefault(); // отменяем стандартную перезагрузку страницы

        const popupAgree = document.getElementById('popupAgree');
        if (popupAgree && !popupAgree.checked) {
          alert('Для отправки заявки необходимо согласие на обработку персональных данных');
          return;
        }

        alert('Заявка успешно отправлена! Мы свяжемся с вами.'); // сообщение
        modalForm.reset(); // очищаем поля формы
        hideModal(); // закрываем окно
      });
    }
  }

  // 4. функция кнопки возврата наверх
  function setupScrollToTop() {
    const btn = document.getElementById('scrollTopBtn'); // сама кнопка

    if (!btn) return; // если кнопки нет, выходим

    // отслеживаем положение скролла страницы
    window.addEventListener('scroll', function () {
      // если прокрутили больше 280px - показываем кнопку
      if (window.pageYOffset > 280) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active'); // иначе прячем
      }
    });

    // плавный возврат наверх при клике
    btn.addEventListener('click', function () {
      window.scrollTo({
        top: 0, // верхняя граница
        behavior: 'smooth' // плавная анимация скролла
      });
    });
  }

  // 5. функция аккордеона FAQ
  function setupAccordion() {
    const cards = document.querySelectorAll('.faq-card'); // все карточки с вопросами

    cards.forEach(function (card) {
      const header = card.querySelector('.faq-card__header'); // кнопка с текстом вопроса
      const body = card.querySelector('.faq-card__body'); // блок с текстом ответа

      if (!header || !body) return;

      header.addEventListener('click', function () {
        // проверяем, раскрыта ли карточка сейчас
        const isExpanded = card.classList.contains('is-expanded');

        // сворачиваем все остальные карточки
        cards.forEach(function (otherCard) {
          if (otherCard !== card) {
            otherCard.classList.remove('is-expanded');
            const otherHeader = otherCard.querySelector('.faq-card__header');
            const otherBody = otherCard.querySelector('.faq-card__body');
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
            if (otherBody) otherBody.style.maxHeight = null; // убираем высоту
          }
        });

        // переключаем текущую карточку
        if (isExpanded) {
          card.classList.remove('is-expanded'); // закрываем
          header.setAttribute('aria-expanded', 'false');
          body.style.maxHeight = null; // сбрасываем высоту
        } else {
          card.classList.add('is-expanded'); // открываем
          header.setAttribute('aria-expanded', 'true');
          // вычисляем точную высоту содержимого для плавной анимации
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  }

  // 6. Функция интерактивной витрины продуктов SportМихэль
  function setupProductGallery() {
    const mainImg = document.getElementById('activeGalleryImage');
    const badge = document.getElementById('activeGalleryBadge');
    const category = document.getElementById('activeGalleryCategory');
    const title = document.getElementById('activeGalleryTitle');
    const desc = document.getElementById('activeGalleryDesc');
    const price = document.getElementById('activeGalleryPrice');
    const oldPrice = document.getElementById('activeGalleryOldPrice');
    const orderBtn = document.getElementById('activeGalleryOrderBtn');

    const v1 = document.getElementById('specMihelVal1');
    const l1 = document.getElementById('specMihelLbl1');
    const v2 = document.getElementById('specMihelVal2');
    const l2 = document.getElementById('specMihelLbl2');
    const v3 = document.getElementById('specMihelVal3');
    const l3 = document.getElementById('specMihelLbl3');
    const v4 = document.getElementById('specMihelVal4');
    const l4 = document.getElementById('specMihelLbl4');

    const tabs = document.querySelectorAll('.gallery-view__tab');
    const orderTextarea = document.getElementById('formComment') || document.querySelector('textarea[name="comment"]');

    if (tabs.length === 0) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (tab.classList.contains('is-selected')) return;

        tabs.forEach(function (t) {
          t.classList.remove('is-selected');
        });
        tab.classList.add('is-selected');

        if (mainImg) {
          mainImg.style.opacity = '0';
          mainImg.style.transform = 'scale(0.92)';
        }
        if (title) title.style.opacity = '0';
        if (desc) desc.style.opacity = '0';

        setTimeout(function () {
          if (mainImg) {
            mainImg.src = tab.dataset.img;
            mainImg.alt = tab.dataset.title;
            mainImg.style.opacity = '1';
            mainImg.style.transform = 'scale(1)';
          }

          if (badge) badge.textContent = tab.dataset.badge;
          if (category) category.textContent = tab.dataset.cat;
          if (title) {
            title.textContent = tab.dataset.title;
            title.style.opacity = '1';
          }
          if (desc) {
            desc.textContent = tab.dataset.desc;
            desc.style.opacity = '1';
          }

          if (v1) v1.textContent = tab.dataset.v1;
          if (l1) l1.textContent = tab.dataset.l1;
          if (v2) v2.textContent = tab.dataset.v2;
          if (l2) l2.textContent = tab.dataset.l2;
          if (v3) v3.textContent = tab.dataset.v3;
          if (l3) l3.textContent = tab.dataset.l3;
          if (v4) v4.textContent = tab.dataset.v4;
          if (l4) l4.textContent = tab.dataset.l4;

          if (price) price.textContent = tab.dataset.price;
          if (oldPrice) oldPrice.textContent = tab.dataset.old;
        }, 170);
      });
    });

    if (orderBtn) {
      orderBtn.addEventListener('click', function () {
        const selected = document.querySelector('.gallery-view__tab.is-selected');
        if (selected && orderTextarea) {
          orderTextarea.value = 'Здравствуйте! Хочу заказать: ' + selected.dataset.title + ' (' + selected.dataset.price + ').';
        }
      });
    }
  }

  // 7. Функция авторизации и профиля пользователя SportFuel
  function setupAuthModal() {
    const modal = document.getElementById('authModal');
    const backdrop = document.getElementById('authModalBackdrop');
    const closeBtn = document.getElementById('authModalClose');
    const authBtn = document.getElementById('headerAuthBtn');
    const headerAuthStatus = document.getElementById('headerAuthStatus');

    const tabBtnLogin = document.getElementById('tabBtnLogin');
    const tabBtnRegister = document.getElementById('tabBtnRegister');
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const authModalTabs = document.getElementById('authModalTabs');

    const switchRegLink = document.getElementById('switchRegLink');
    const switchLoginLink = document.getElementById('switchLoginLink');

    const modalAuthAlert = document.getElementById('modalAuthAlert');
    const modalLoggedInView = document.getElementById('modalLoggedInView');
    const modalUserName = document.getElementById('modalUserName');
    const modalUserEmail = document.getElementById('modalUserEmail');
    const modalTokenBox = document.getElementById('modalTokenBox');
    const modalLogoutBtn = document.getElementById('modalLogoutBtn');

    const loginForm = document.getElementById('modalLoginForm');
    const registerForm = document.getElementById('modalRegisterForm');

    function updateHeaderUser() {
      const token = localStorage.getItem('jwt_token');
      const userStr = localStorage.getItem('auth_user');
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          if (headerAuthStatus) headerAuthStatus.textContent = user.name || 'Профиль';
        } catch (e) {
          if (headerAuthStatus) headerAuthStatus.textContent = 'Войти';
        }
      } else {
        if (headerAuthStatus) headerAuthStatus.textContent = 'Войти';
      }
    }

    function checkModalState() {
      const token = localStorage.getItem('jwt_token');
      const userStr = localStorage.getItem('auth_user');

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          if (modalUserName) modalUserName.textContent = user.name;
          if (modalUserEmail) modalUserEmail.textContent = user.email;

          if (modalLoggedInView) modalLoggedInView.style.display = 'block';
          if (tabLogin) tabLogin.style.display = 'none';
          if (tabRegister) tabRegister.style.display = 'none';
          if (authModalTabs) authModalTabs.style.display = 'none';
        } catch (e) {
          showLoggedOutState();
        }
      } else {
        showLoggedOutState();
      }
      updateHeaderUser();
    }

    function showLoggedOutState() {
      if (modalLoggedInView) modalLoggedInView.style.display = 'none';
      if (authModalTabs) authModalTabs.style.display = 'flex';
      switchToLogin();
    }

    function showAlert(msg, type) {
      if (!modalAuthAlert) return;
      modalAuthAlert.className = 'auth-alert is-visible auth-alert--' + type;
      modalAuthAlert.innerHTML = msg;
    }

    function hideAlert() {
      if (!modalAuthAlert) return;
      modalAuthAlert.className = 'auth-alert';
      modalAuthAlert.innerHTML = '';
    }

    function switchToLogin() {
      hideAlert();
      if (tabBtnLogin) tabBtnLogin.classList.add('is-active');
      if (tabBtnRegister) tabBtnRegister.classList.remove('is-active');
      if (tabLogin) { tabLogin.classList.add('is-active'); tabLogin.style.display = 'block'; }
      if (tabRegister) { tabRegister.classList.remove('is-active'); tabRegister.style.display = 'none'; }
    }

    function switchToRegister() {
      hideAlert();
      if (tabBtnRegister) tabBtnRegister.classList.add('is-active');
      if (tabBtnLogin) tabBtnLogin.classList.remove('is-active');
      if (tabRegister) { tabRegister.classList.add('is-active'); tabRegister.style.display = 'block'; }
      if (tabLogin) { tabLogin.classList.remove('is-active'); tabLogin.style.display = 'none'; }
    }

    function openModal() {
      if (!modal) return;
      checkModalState();
      hideAlert();
      modal.classList.add('is-visible');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-visible');
      modal.setAttribute('aria-hidden', 'true');
    }

    if (authBtn) authBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    if (tabBtnLogin) tabBtnLogin.addEventListener('click', switchToLogin);
    if (tabBtnRegister) tabBtnRegister.addEventListener('click', switchToRegister);
    if (switchRegLink) switchRegLink.addEventListener('click', (e) => { e.preventDefault(); switchToRegister(); });
    if (switchLoginLink) switchLoginLink.addEventListener('click', (e) => { e.preventDefault(); switchToLogin(); });

    if (modalLogoutBtn) {
      modalLogoutBtn.addEventListener('click', () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('auth_user');
        showLoggedOutState();
        showAlert('Вы вышли из учетной записи', 'info');
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();

        const loginAgree = document.getElementById('modalLoginAgree');
        if (loginAgree && !loginAgree.checked) {
          showAlert('Для входа необходимо согласие на обработку персональных данных', 'danger');
          return;
        }

        const email = document.getElementById('modalLoginEmail').value.trim();
        const password = document.getElementById('modalLoginPass').value;

        try {
          const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
          });
          const data = await res.json();
          if (res.ok) {
            localStorage.setItem('jwt_token', data.token);
            if (data.user) localStorage.setItem('auth_user', JSON.stringify(data.user));
            loginForm.reset();
            checkModalState();
            showAlert('Авторизация успешна!', 'success');
          } else {
            showAlert(data.message || 'Ошибка входа', 'danger');
          }
        } catch (err) {
          showAlert('Ошибка сети или сервер недоступен', 'danger');
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();

        const regAgree = document.getElementById('modalRegAgree');
        if (regAgree && !regAgree.checked) {
          showAlert('Для регистрации необходимо подтвердить согласие на обработку персональных данных', 'danger');
          return;
        }

        const name = document.getElementById('modalRegName').value.trim();
        const email = document.getElementById('modalRegEmail').value.trim();
        const password = document.getElementById('modalRegPass').value;

        try {
          const res = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
          });
          const data = await res.json();
          if (res.ok) {
            registerForm.reset();
            switchToLogin();
            showAlert('Регистрация успешна! Теперь вы можете войти.', 'success');
          } else {
            showAlert(data.message || 'Ошибка регистрации', 'danger');
          }
        } catch (err) {
          showAlert('Ошибка сети или сервер недоступен', 'danger');
        }
      });
    }

    updateHeaderUser();
  }

  // 8. функция модального окна политики конфиденциальности и плашки Cookies
  function setupPrivacyAndConsent() {
    const modal = document.getElementById('privacyPolicyModal');
    const closeBtn = document.getElementById('privacyPolicyClose');
    const backdrop = document.getElementById('privacyPolicyBackdrop');
    const confirmBtn = document.getElementById('privacyPolicyConfirmBtn');
    const triggers = document.querySelectorAll('.open-privacy-policy');

    const cookieBanner = document.getElementById('cookieConsentBanner');
    const cookieAcceptBtn = document.getElementById('cookieAcceptBtn');
    const CONSENT_STORAGE_KEY = 'sportfuel_privacy_accepted';

    function openModal(e) {
      if (e && e.preventDefault) e.preventDefault();
      if (modal) {
        modal.classList.add('is-visible');
        modal.setAttribute('aria-hidden', 'false');
      }
    }

    function closeModal() {
      if (modal) {
        modal.classList.remove('is-visible');
        modal.setAttribute('aria-hidden', 'true');
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', openModal);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        closeModal();
        localStorage.setItem(CONSENT_STORAGE_KEY, 'true');
        if (cookieBanner) cookieBanner.classList.remove('is-active');
      });
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-visible')) {
        closeModal();
      }
    });

    // Работа плашки согласия на обработку данных / Cookies
    if (cookieBanner) {
      const isAccepted = localStorage.getItem(CONSENT_STORAGE_KEY) === 'true';
      if (!isAccepted) {
        setTimeout(function () {
          cookieBanner.classList.add('is-active');
        }, 600);
      }

      if (cookieAcceptBtn) {
        cookieAcceptBtn.addEventListener('click', function () {
          localStorage.setItem(CONSENT_STORAGE_KEY, 'true');
          cookieBanner.classList.remove('is-active');
        });
      }
    }
  }

  // ========================================================
  // Интерактивная база тренировок и упражнений
  // ========================================================
  function setupWgerExerciseCatalog() {
    // Получение контейнера карточек
    const container = document.getElementById('wgerExercisesContainer') || document.querySelector('.characters-container');
    const spinner = document.getElementById('wgerSpinner');
    const errorBox = document.getElementById('wgerError');
    const retryBtn = document.getElementById('wgerRetryBtn');
    const refreshBtn = document.getElementById('wgerRefreshBtn');
    const filterBtns = document.querySelectorAll('#wgerCategoryFilters .api-filter-btn');

    if (!container) return;

    let currentCategory = 'all';

    // Словари перевода категорий, инвентаря и мышц
    const categoryTranslations = {
      'Abs': 'Мышцы пресса',
      'Arms': 'Мышцы рук',
      'Legs': 'Мышцы ног',
      'Shoulders': 'Плечевой пояс',
      'Chest': 'Грудные мышцы',
      'Back': 'Мышцы спины',
      'Calves': 'Икроножные мышцы',
      'Cardio': 'Кардионагрузка'
    };

    const equipmentTranslations = {
      'Barbell': 'Штанга',
      'Dumbbell': 'Гантели',
      'Kettlebell': 'Гиря',
      'Bench': 'Спортивная скамья',
      'Pull-up bar': 'Турник / перекладина',
      'Swiss Ball': 'Гимнастический фитбол',
      'SZ-Bar': 'Изогнутый гриф (W-образный)',
      'none (bodyweight)': 'Собственный вес (без инвентаря)',
      'none': 'Без инвентаря'
    };

    const muscleTranslations = {
      'Hamstrings': 'Задняя поверхность бедра',
      'Glutes': 'Ягодичные мышцы',
      'Abs': 'Пресс (прямая мышца живота)',
      'Quads': 'Квадрицепс бедра',
      'Biceps': 'Бицепс',
      'Triceps': 'Трицепс',
      'Deltoids': 'Дельтовидные мышцы (плечи)',
      'Chest': 'Грудные мышцы',
      'Lats': 'Широчайшие мышцы спины',
      'Trapezius': 'Трапециевидные мышцы',
      'Obliques': 'Косые мышцы пресса',
      'Calves': 'Икроножные мышцы'
    };

    function translateExerciseName(name) {
      if (!name) return 'Комплексное силовое упражнение';
      const n = name.toLowerCase();
      if (n.includes('kettlebell swing')) return 'Махи гирей двумя руками (Kettlebell Swing)';
      if (n.includes('bench press')) return 'Классический жим штанги лежа';
      if (n.includes('squat')) return 'Приседания со штангой / с собственным весом';
      if (n.includes('deadlift')) return 'Становая тяга со штангой';
      if (n.includes('pull-up') || n.includes('chin-up')) return 'Подтягивания на перекладине';
      if (n.includes('push-up')) return 'Отжимания от пола в упоре лежа';
      if (n.includes('bicep curl')) return 'Сгибания рук с гантелями на бицепс';
      if (n.includes('tricep')) return 'Разгибания рук на трицепс';
      if (n.includes('crunch')) return 'Скручивания на мышцы пресса';
      if (n.includes('plank')) return 'Статическая планка на предплечьях';
      if (n.includes('lunge')) return 'Выпады вперед для укрепления бедер';
      if (n.includes('shoulder press')) return 'Армейский жим гантелей вверх';
      return name;
    }

    function translateExerciseDescription(name, desc) {
      const n = (name || '').toLowerCase();
      if (n.includes('kettlebell swing')) {
        return 'Взрывное базовое движение с гирей. Развивает мощность ягодичных мышц, укрепляет поясничный отдел и развивает общую выносливость.';
      }
      if (n.includes('squat')) {
        return 'Главное базовое движение для развития мышц ног и ягодиц. Формирует сильный кор и правильную осанку.';
      }
      if (n.includes('bench press')) {
        return 'Базовое силовое упражнение для максимального развития грудных мышц, передних дельт и трицепсов.';
      }
      if (n.includes('deadlift')) {
        return 'Мощное комплексное движение, задействующее всю заднюю мышечную цепь от стоп до трапеций.';
      }
      if (n.includes('pull-up')) {
        return 'Эффективное упражнение для создания V-образного силуэта спины и развития силы хвата.';
      }
      if (n.includes('push-up')) {
        return 'Классическое упражнение с собственным весом для укрепления груди, плеч и стабилизаторов кора.';
      }
      if (n.includes('crunch') || n.includes('abs')) {
        return 'Изолированное упражнение на прямую мышцу живота для формирования рельефного пресса.';
      }
      return 'Функциональное тренировочное упражнение для развития силы, стабильности суставов и выносливости.';
    }

    // Формирование карточки упражнения с описанием и параметрами
    function createCharacterCard(exercise) {
      const translations = exercise.translations || [];
      const tr = translations.find((t) => t.language === 2) || translations[0] || {};
      const originalName = tr.name || `Упражнение #${exercise.id}`;
      const title = translateExerciseName(originalName);
      const desc = translateExerciseDescription(originalName, tr.description);

      const rawCat = exercise.category?.name || 'Фитнес';
      const categoryName = categoryTranslations[rawCat] || rawCat;

      const equipment = (exercise.equipment && exercise.equipment.length > 0)
        ? exercise.equipment.map((e) => equipmentTranslations[e.name] || e.name).join(', ')
        : 'Собственный вес (без инвентаря)';

      const musclesList = (exercise.muscles && exercise.muscles.length > 0)
        ? exercise.muscles.map((m) => muscleTranslations[m.name_en] || muscleTranslations[m.name] || m.name_en || m.name).join(', ')
        : 'Комплексные группы мышц';

      // Фото упражнения или анатомическая схема мышцы
      const imageUrl = exercise.images?.[0]?.image 
        || exercise.muscles?.[0]?.image_url_main 
        || exercise.muscles_secondary?.[0]?.image_url_main 
        || 'img/hero-fitness.png';

      return `
        <article class="character-card exercise-card">
          <div class="exercise-card__img-box">
            <span class="exercise-card__cat-badge">${categoryName}</span>
            <img 
              src="${imageUrl}" 
              alt="${title}"
              loading="lazy"
              decoding="async"
              onerror="this.onerror=null; this.src='https://wger.de/static/images/muscles/main/muscle-6.svg';"
            >
          </div>

          <div class="exercise-card__content">
            <h4 class="exercise-card__title">${title}</h4>
            <p class="exercise-card__desc">${desc}</p>

            <div class="exercise-card__meta-row">
              <div>🎯 <strong>Целевые мышцы:</strong> ${musclesList}</div>
              <div>🏋️ <strong>Инвентарь:</strong> ${equipment}</div>
            </div>

            <div class="exercise-card__footer">
              <span style="font-size: 0.85rem; font-weight: 700; color: #2563eb;">Упражнение №${exercise.id}</span>
              <button type="button" class="btn btn--accent btn-order-workout" data-title="${title}" style="padding: 7px 14px; font-size: 0.82rem;">
                Записаться на занятие
              </button>
            </div>
          </div>
        </article>
      `;
    }

    // Загрузка данных упражнений и обработка ответа
    async function getCharacters(cat = 'all') {
      if (spinner) spinner.style.display = 'flex';
      if (errorBox) errorBox.style.display = 'none';
      container.innerHTML = '';

      let url = 'https://wger.de/api/v2/exerciseinfo/?limit=12';
      if (cat !== 'all') {
        url = `https://wger.de/api/v2/exerciseinfo/?category=${cat}&limit=12`;
      }

      try {
        // Выполнение запроса
        const response = await fetch(url);

        // Проверка свойства ok
        if (!response.ok) {
          throw new Error('Ошибка сервера при получении данных: ' + response.status);
        }

        // Преобразование в JSON
        const data = await response.json();

        // Получение массива упражнений
        const exercises = data.results || [];
        console.log('Данные упражнений успешно загружены:', exercises);

        if (exercises.length === 0) {
          container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 40px 0;">Упражнения для данной группы мышц не найдены.</p>';
          return;
        }

        // Перебор массива и вывод на страницу
        exercises.forEach((exercise) => {
          container.innerHTML += createCharacterCard(exercise);
        });

      } catch (error) {
        console.error('Ошибка при загрузке упражнений:', error);
        // Вывод сообщения об ошибке
        if (errorBox) {
          errorBox.style.display = 'block';
          const msgEl = errorBox.querySelector('p');
          if (msgEl) msgEl.textContent = 'Не удалось загрузить упражнения. Пожалуйста, попробуйте снова.';
        }
      } finally {
        if (spinner) spinner.style.display = 'none';
        console.log('Запрос к каталогу упражнений завершен');
      }
    }

    // Переключение вкладок фильтра
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        this.classList.add('is-active');
        currentCategory = this.getAttribute('data-cat') || 'all';
        getCharacters(currentCategory);
      });
    });

    // Кнопка обновления
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function () {
        getCharacters(currentCategory);
      });
    }

    // Кнопка повторной попытки
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        getCharacters(currentCategory);
      });
    }

    // Интеграция кнопки карточки с модальным окном записи на тренировку
    container.addEventListener('click', function (e) {
      const orderBtn = e.target.closest('.btn-order-workout');
      if (orderBtn) {
        const title = orderBtn.getAttribute('data-title');
        const modal = document.getElementById('appModal');
        if (modal) {
          modal.classList.add('is-visible');
          modal.setAttribute('aria-hidden', 'false');
          const commentInput = modal.querySelector('textarea, input[name="comment"]');
          if (commentInput) {
            commentInput.value = `Тренировочный комплекс: ${title}`;
          }
        }
      }
    });

    // Первичный запуск загрузки
    getCharacters('all');
  }

  // точка входа: запускаем все функции после построения DOM-дерева
  document.addEventListener('DOMContentLoaded', function () {
    setupThemeToggle(); // инициализация темы
    setupMobileNavigation(); // инициализация мобильного меню
    setupFeedbackModal(); // инициализация модального окна
    setupAuthModal(); // инициализация модуля учетных записей
    setupPrivacyAndConsent(); // инициализация согласия на обработку ПДн и Cookies
    setupScrollToTop(); // инициализация кнопки наверх
    setupAccordion(); // инициализация аккордеона
    setupProductGallery(); // инициализация галереи
    setupWgerExerciseCatalog(); // Инициализация базы упражнений
  });
})();
