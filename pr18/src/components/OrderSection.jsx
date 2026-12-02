import { useState } from 'react';
import { IMaskInput } from 'react-imask';
import { createRequest } from '../utils/requestsApi';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  topic: 'Подбор спортивного питания',
  message: '',
  agreement: true
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function OrderSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  function validate() {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Введите имя (минимум 2 символа)';
    }
    if (formData.phone.replace(/\D/g, '').length < 11) {
      nextErrors.phone = 'Введите полный номер телефона по маске';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Введите корректный адрес электронной почты';
    }
    if (!formData.topic.trim()) {
      nextErrors.topic = 'Выберите тему обращения';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Опишите запрос подробнее (минимум 10 символов)';
    }
    if (!formData.agreement) {
      nextErrors.agreement = 'Необходимо согласие на обработку данных';
    }
    return nextErrors;
  }

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitResult(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await createRequest({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        topic: formData.topic,
        message: formData.message.trim()
      });
      setSubmitResult({
        type: 'success',
        text: `Заявка №${response.id} успешно отправлена! Мы свяжемся с вами в ближайшее время.`
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setSubmitResult({
        type: 'error',
        text: error.message || 'Не удалось отправить заявку. Проверьте подключение к серверу.'
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="order-section" id="order">
      <div className="wrapper">
        <div className="order-section__header">
          <h2 className="section-title">Персональный подбор питания</h2>
          <p className="order-section__desc">
            Оставьте заявку — наш специалист свяжется с вами в течение 15 минут и составит индивидуальный план приема добавок под ваши цели.
          </p>
        </div>

        <div className="order-section__card">
          <form className="lead-form" onSubmit={handleSubmit} noValidate>
            <div className="lead-form__row">
              <div className="lead-form__col">
                <label htmlFor="lead-name" className="lead-form__label">
                  Ваше имя <span className="lead-form__star">*</span>
                </label>
                <input
                  type="text"
                  id="lead-name"
                  className={`lead-form__control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="Иван Петров"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="lead-form__col">
                <label htmlFor="lead-phone" className="lead-form__label">
                  Телефон <span className="lead-form__star">*</span>
                </label>
                <IMaskInput
                  mask="+{7} (000) 000-00-00"
                  id="lead-phone"
                  className={`lead-form__control ${errors.phone ? 'is-invalid' : ''}`}
                  placeholder="+7 (900) 123-45-67"
                  value={formData.phone}
                  onAccept={(value) => handleChange('phone', value)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-email" className="lead-form__label">
                Электронная почта <span className="lead-form__star">*</span>
              </label>
              <input
                type="email"
                id="lead-email"
                className={`lead-form__control ${errors.email ? 'is-invalid' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-topic" className="lead-form__label">
                Тема обращения <span className="lead-form__star">*</span>
              </label>
              <select
                id="lead-topic"
                className={`lead-form__control lead-form__select ${errors.topic ? 'is-invalid' : ''}`}
                value={formData.topic}
                onChange={(e) => handleChange('topic', e.target.value)}
              >
                <option value="Подбор спортивного питания">Подбор спортивного питания</option>
                <option value="Консультация по протеину и набору массы">Консультация по протеину и набору массы</option>
                <option value="Восстановление и аминокислоты BCAA">Восстановление и аминокислоты BCAA</option>
                <option value="Оптовый заказ / сотрудничество">Оптовый заказ / сотрудничество</option>
              </select>
              {errors.topic && <span className="field-error">{errors.topic}</span>}
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-message" className="lead-form__label">
                Текст заявки <span className="lead-form__star">*</span>
              </label>
              <textarea
                id="lead-message"
                className={`lead-form__control lead-form__textarea ${errors.message ? 'is-invalid' : ''}`}
                placeholder="Укажите ваш вид спорта, цели или интересующие добавки (минимум 10 символов)..."
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
              ></textarea>
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <div className="lead-form__agree">
              <input
                type="checkbox"
                id="lead-agree"
                className="lead-form__checkbox"
                checked={formData.agreement}
                onChange={(e) => handleChange('agreement', e.target.checked)}
              />
              <label htmlFor="lead-agree" className="lead-form__agree-label">
                Согласен на обработку персональных данных <span className="lead-form__star">*</span>
              </label>
            </div>
            {errors.agreement && <span className="field-error">{errors.agreement}</span>}

            {submitResult && (
              <div className={`form-alert form-alert--${submitResult.type}`}>
                {submitResult.text}
              </div>
            )}

            <button type="submit" className="btn btn--accent lead-form__btn" disabled={submitting}>
              {submitting ? 'Отправка...' : 'Отправить заявку'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default OrderSection;
