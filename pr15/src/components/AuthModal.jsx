import { useState } from 'react';
import { loginUser, registerUser } from '../utils/requestsApi';

function AuthModal({ isOpen, onClose, onAuthSuccess, currentUser, onLogout }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    setAlert(null);
    setLoading(true);

    try {
      if (mode === 'register') {
        await registerUser(name, email, password);
        const loginData = await loginUser(email, password);
        onAuthSuccess(loginData.user, loginData.token);
        onClose();
      } else {
        const loginData = await loginUser(email, password);
        onAuthSuccess(loginData.user, loginData.token);
        onClose();
      }
    } catch (error) {
      setAlert({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="popup-modal is-visible" role="dialog" aria-modal="true">
      <div className="popup-modal__backdrop" onClick={onClose}></div>
      <div className="popup-modal__window" style={{ maxWidth: '460px' }}>
        <button className="popup-modal__close" type="button" onClick={onClose} aria-label="Закрыть">
          &times;
        </button>

        {currentUser ? (
          <div>
            <h3 className="popup-modal__title">Профиль пользователя</h3>
            <div className="admin-profile-box">
              <p><strong>Имя:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Роль:</strong> {currentUser.role === 'admin' ? 'Администратор' : 'Покупатель'}</p>
            </div>
            <button
              type="button"
              className="btn btn--outline"
              style={{ width: '100%', marginTop: '14px' }}
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              Выйти из аккаунта
            </button>
          </div>
        ) : (
          <div>
            <div className="auth-modal__tabs">
              <button
                type="button"
                className={`auth-modal__tab ${mode === 'login' ? 'is-active' : ''}`}
                onClick={() => { setMode('login'); setAlert(null); }}
              >
                Вход
              </button>
              <button
                type="button"
                className={`auth-modal__tab ${mode === 'register' ? 'is-active' : ''}`}
                onClick={() => { setMode('register'); setAlert(null); }}
              >
                Регистрация
              </button>
            </div>

            {alert && (
              <div className={`form-alert form-alert--${alert.type}`} style={{ marginBottom: '12px' }}>
                {alert.text}
              </div>
            )}

            <form className="popup-modal__form" onSubmit={handleSubmit}>
              {mode === 'register' && (
                <div className="lead-form__group">
                  <label className="lead-form__label">Имя</label>
                  <input
                    type="text"
                    className="lead-form__control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Иван"
                    required
                  />
                </div>
              )}

              <div className="lead-form__group">
                <label className="lead-form__label">Email</label>
                <input
                  type="email"
                  className="lead-form__control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@sportmihel.ru"
                  required
                />
              </div>

              <div className="lead-form__group">
                <label className="lead-form__label">Пароль</label>
                <input
                  type="password"
                  className="lead-form__control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Минимум 6 символов"
                  required
                />
              </div>

              <button type="submit" className="btn btn--accent popup-modal__submit" disabled={loading}>
                {loading ? 'Загрузка...' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthModal;
