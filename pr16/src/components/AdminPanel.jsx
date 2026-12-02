import { useEffect, useState } from 'react';
import {
  deleteRequest,
  fetchRequests,
  updateRequest,
  updateRequestStatus
} from '../utils/requestsApi';

const STATUS_LABELS = {
  new: 'Новая',
  in_progress: 'В работе',
  accepted: 'Принята',
  rejected: 'Отклонена',
  completed: 'Завершена'
};

function AdminPanel({ token, currentUser, onClose }) {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  async function loadRequests() {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchRequests(token, { search, status: statusFilter });
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, [token, statusFilter]);

  async function handleStatusChange(id, nextStatus) {
    if (nextStatus === 'rejected') {
      setRejectTarget(id);
      setRejectReason('');
      return;
    }

    try {
      await updateRequestStatus(token, id, nextStatus);
      await loadRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleConfirmReject(event) {
    event.preventDefault();
    if (rejectReason.trim().length < 3) {
      setError('Укажите причину отклонения (минимум 3 символа)');
      return;
    }
    try {
      await updateRequestStatus(token, rejectTarget, 'rejected', rejectReason.trim());
      setRejectTarget(null);
      setRejectReason('');
      await loadRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSaveEdit(event) {
    event.preventDefault();
    try {
      await updateRequest(token, editingRequest.id, editingRequest);
      setEditingRequest(null);
      await loadRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`Удалить заявку №${id}? Это действие необратимо.`)) return;
    try {
      await deleteRequest(token, id);
      if (selectedRequest?.id === id) setSelectedRequest(null);
      await loadRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <section className="admin-panel" id="admin">
        <div className="wrapper">
          <div className="admin-panel__card">
            <h2>Административная панель</h2>
            <p className="field-error" style={{ marginTop: '10px' }}>
              Доступ запрещён. Войдите под учётной записью администратора (например, admin@sportmihel.ru).
            </p>
            <button type="button" className="btn btn--outline" style={{ marginTop: '14px' }} onClick={onClose}>
              Вернуться на сайт
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-panel" id="admin">
      <div className="wrapper">
        <div className="admin-panel__header">
          <div>
            <h2 className="section-title" style={{ marginBottom: '4px', textAlign: 'left' }}>
              Административная панель заявок
            </h2>
            <p style={{ color: 'var(--color-gray)', fontSize: '0.92rem' }}>
              Управление обращениями клиентов SportМихэль (MySQL + JWT)
            </p>
          </div>
          <button type="button" className="btn btn--outline" onClick={onClose}>
            ← На витрину
          </button>
        </div>

        <div className="admin-panel__toolbar">
          <div className="catalog-search" style={{ flex: '1 1 280px' }}>
            <input
              type="text"
              className="catalog-search__input"
              placeholder="Поиск по имени, email, телефону или теме..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="lead-form__control"
            style={{ width: 'auto', minWidth: '180px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Все статусы</option>
            {Object.entries(STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>

          <button type="button" className="btn btn--accent" onClick={loadRequests}>
            Найти / Обновить
          </button>
        </div>

        {error && <div className="form-alert form-alert--error">{error}</div>}

        {loading ? (
          <p style={{ padding: '24px 0', color: 'var(--color-gray)' }}>Загрузка заявок...</p>
        ) : requests.length === 0 ? (
          <div className="catalog-empty">
            <p>Заявок по заданным параметрам не найдено.</p>
          </div>
        ) : (
          <div className="admin-requests-list">
            {requests.map((item) => (
              <article key={item.id} className="admin-request-card">
                <div className="admin-request-card__top">
                  <div>
                    <strong>№{item.id} — {item.name}</strong>
                    <span className="admin-request-card__topic">{item.topic}</span>
                  </div>
                  <span className={`admin-status-badge status-${item.status}`}>
                    {STATUS_LABELS[item.status] || item.status}
                  </span>
                </div>

                <div className="admin-request-card__contacts">
                  <span>📞 {item.phone}</span>
                  <span>✉️ {item.email}</span>
                </div>

                <p className="admin-request-card__msg">{item.message}</p>

                {item.admin_comment && (
                  <p className="admin-request-card__comment">
                    <strong>Комментарий администратора:</strong> {item.admin_comment}
                  </p>
                )}

                <div className="admin-request-card__actions">
                  <select
                    className="lead-form__control"
                    style={{ width: 'auto', padding: '6px 10px', fontSize: '0.85rem' }}
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  >
                    {Object.entries(STATUS_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>

                  <button
                    type="button"
                    className="catalog-card__details-btn"
                    onClick={() => setSelectedRequest(item)}
                  >
                    Подробнее
                  </button>

                  <button
                    type="button"
                    className="catalog-card__details-btn"
                    onClick={() => setEditingRequest({ ...item })}
                  >
                    Редактировать
                  </button>

                  <button
                    type="button"
                    className="favorite-btn is-active"
                    onClick={() => handleDelete(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {selectedRequest && (
          <div className="popup-modal is-visible">
            <div className="popup-modal__backdrop" onClick={() => setSelectedRequest(null)}></div>
            <div className="popup-modal__window">
              <button className="popup-modal__close" type="button" onClick={() => setSelectedRequest(null)}>
                &times;
              </button>
              <h3 className="popup-modal__title">Заявка №{selectedRequest.id}</h3>
              <div className="admin-profile-box">
                <p><strong>Имя:</strong> {selectedRequest.name}</p>
                <p><strong>Телефон:</strong> {selectedRequest.phone}</p>
                <p><strong>Email:</strong> {selectedRequest.email}</p>
                <p><strong>Тема:</strong> {selectedRequest.topic}</p>
                <p><strong>Статус:</strong> {STATUS_LABELS[selectedRequest.status] || selectedRequest.status}</p>
                <p><strong>Сообщение:</strong> {selectedRequest.message}</p>
                {selectedRequest.admin_comment && (
                  <p><strong>Комментарий:</strong> {selectedRequest.admin_comment}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {editingRequest && (
          <div className="popup-modal is-visible">
            <div className="popup-modal__backdrop" onClick={() => setEditingRequest(null)}></div>
            <div className="popup-modal__window">
              <button className="popup-modal__close" type="button" onClick={() => setEditingRequest(null)}>
                &times;
              </button>
              <h3 className="popup-modal__title">Редактирование заявки №{editingRequest.id}</h3>
              <form className="popup-modal__form" onSubmit={handleSaveEdit}>
                <div className="lead-form__group">
                  <label className="lead-form__label">Имя</label>
                  <input
                    className="lead-form__control"
                    value={editingRequest.name}
                    onChange={(e) => setEditingRequest({ ...editingRequest, name: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__group">
                  <label className="lead-form__label">Телефон</label>
                  <input
                    className="lead-form__control"
                    value={editingRequest.phone}
                    onChange={(e) => setEditingRequest({ ...editingRequest, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__group">
                  <label className="lead-form__label">Email</label>
                  <input
                    className="lead-form__control"
                    value={editingRequest.email}
                    onChange={(e) => setEditingRequest({ ...editingRequest, email: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__group">
                  <label className="lead-form__label">Тема</label>
                  <input
                    className="lead-form__control"
                    value={editingRequest.topic}
                    onChange={(e) => setEditingRequest({ ...editingRequest, topic: e.target.value })}
                    required
                  />
                </div>
                <div className="lead-form__group">
                  <label className="lead-form__label">Сообщение</label>
                  <textarea
                    className="lead-form__control"
                    value={editingRequest.message}
                    onChange={(e) => setEditingRequest({ ...editingRequest, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn--accent popup-modal__submit">
                  Сохранить изменения
                </button>
              </form>
            </div>
          </div>
        )}

        {rejectTarget && (
          <div className="popup-modal is-visible">
            <div className="popup-modal__backdrop" onClick={() => setRejectTarget(null)}></div>
            <div className="popup-modal__window">
              <button className="popup-modal__close" type="button" onClick={() => setRejectTarget(null)}>
                &times;
              </button>
              <h3 className="popup-modal__title">Отклонение заявки №{rejectTarget}</h3>
              <form className="popup-modal__form" onSubmit={handleConfirmReject}>
                <div className="lead-form__group">
                  <label className="lead-form__label">Причина отклонения *</label>
                  <textarea
                    className="lead-form__control"
                    placeholder="Укажите причину отклонения..."
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn--accent popup-modal__submit">
                  Отклонить заявку
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminPanel;
