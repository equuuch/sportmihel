import { useState } from 'react';
import { IMaskInput } from 'react-imask';
import { createOrder } from '../utils/requestsApi';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function CartModal({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  token,
  currentUser
}) {
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  function validateOrder() {
    const next = {};
    if (customerName.trim().length < 2) next.name = 'Введите имя получателя';
    if (customerPhone.replace(/\D/g, '').length < 11) next.phone = 'Введите полный номер телефона';
    if (!EMAIL_REGEX.test(customerEmail.trim())) next.email = 'Введите корректный email';
    if (deliveryAddress.trim().length < 5) next.address = 'Укажите адрес доставки';
    return next;
  }

  async function handleCheckout(event) {
    event.preventDefault();
    setOrderResult(null);

    const validationErrors = validateOrder();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await createOrder(
        {
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          delivery_address: deliveryAddress.trim(),
          items: cart.map((item) => ({ id: item.id, quantity: item.quantity }))
        },
        token
      );
      setOrderResult({
        type: 'success',
        text: `Заказ №${response.orderId} на сумму ${Number(response.totalPrice).toLocaleString('ru-RU')} ₽ успешно оформлен!`
      });
      onClearCart();
      setErrors({});
    } catch (error) {
      setOrderResult({
        type: 'error',
        text: error.message || 'Ошибка при оформлении заказа'
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="popup-modal is-visible" role="dialog" aria-modal="true">
      <div className="popup-modal__backdrop" onClick={onClose}></div>
      <div className="popup-modal__window" style={{ maxWidth: '620px', maxHeight: '90vh', overflowY: 'auto' }}>
        <button className="popup-modal__close" type="button" onClick={onClose} aria-label="Закрыть">
          &times;
        </button>

        <h3 className="popup-modal__title">Корзина и оформление заказа</h3>

        {orderResult && (
          <div className={`form-alert form-alert--${orderResult.type}`}>
            {orderResult.text}
          </div>
        )}

        {cart.length === 0 ? (
          <p style={{ color: 'var(--color-gray)', textAlign: 'center', padding: '20px 0' }}>
            Корзина пуста. Добавьте товары из каталога.
          </p>
        ) : (
          <>
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-row__info">
                    <strong>{item.title}</strong>
                    <span>{Number(item.price).toLocaleString('ru-RU')} ₽ / шт.</span>
                  </div>

                  <div className="cart-item-row__controls">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="cart-qty-val">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="favorite-btn is-active"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total-bar">
              <span>Итого к оплате:</span>
              <strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong>
            </div>

            <form className="popup-modal__form" onSubmit={handleCheckout} noValidate>
              <div className="lead-form__group">
                <label className="lead-form__label">Имя получателя *</label>
                <input
                  type="text"
                  className={`lead-form__control ${errors.name ? 'is-invalid' : ''}`}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Иван Петров"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="lead-form__group">
                <label className="lead-form__label">Телефон *</label>
                <IMaskInput
                  mask="+{7} (000) 000-00-00"
                  className={`lead-form__control ${errors.phone ? 'is-invalid' : ''}`}
                  value={customerPhone}
                  onAccept={(val) => setCustomerPhone(val)}
                  placeholder="+7 (900) 123-45-67"
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="lead-form__group">
                <label className="lead-form__label">Email *</label>
                <input
                  type="email"
                  className={`lead-form__control ${errors.email ? 'is-invalid' : ''}`}
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="lead-form__group">
                <label className="lead-form__label">Адрес доставки *</label>
                <input
                  type="text"
                  className={`lead-form__control ${errors.address ? 'is-invalid' : ''}`}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="г. Москва, ул. Спортивная, д. 10, кв. 5"
                />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>

              <button type="submit" className="btn btn--accent popup-modal__submit" disabled={submitting}>
                {submitting ? 'Оформление...' : 'Оформить заказ'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
