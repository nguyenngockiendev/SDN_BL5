const userKey = 'toy-sharing-user';

export function getCurrentUser() {
  try {
    const user = JSON.parse(localStorage.getItem(userKey));
    return user && typeof user._id === 'string' && typeof user.fullName === 'string' ? user : null;
  } catch {
    return null;
  }
}

export function saveCurrentUser(user) {
  localStorage.setItem(userKey, JSON.stringify(user));
  window.dispatchEvent(new Event('auth-changed'));
}

export function clearCurrentUser() {
  localStorage.removeItem(userKey);
  window.dispatchEvent(new Event('auth-changed'));
}
