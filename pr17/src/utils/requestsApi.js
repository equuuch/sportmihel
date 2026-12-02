async function parseJsonResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Ошибка сервера (${response.status})`);
  }
  return data;
}

export async function loginUser(email, password) {
  const response = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return parseJsonResponse(response);
}

export async function registerUser(name, email, password) {
  const response = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  return parseJsonResponse(response);
}

export async function createRequest(payload) {
  const response = await fetch('/api/requests', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return parseJsonResponse(response);
}

export async function fetchRequests(token, { search = '', status = 'all' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (status && status !== 'all') params.set('status', status);

  const response = await fetch(`/api/requests?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return parseJsonResponse(response);
}

export async function updateRequest(token, id, payload) {
  const response = await fetch(`/api/requests/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  return parseJsonResponse(response);
}

export async function updateRequestStatus(token, id, status, admin_comment = '') {
  const response = await fetch(`/api/requests/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status, admin_comment })
  });
  return parseJsonResponse(response);
}

export async function deleteRequest(token, id) {
  const response = await fetch(`/api/requests/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  return parseJsonResponse(response);
}

export async function createOrder(payload, token = '') {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  return parseJsonResponse(response);
}

export async function fetchOrders(token) {
  const response = await fetch('/api/orders', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return parseJsonResponse(response);
}
