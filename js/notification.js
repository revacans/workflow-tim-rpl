const KEY = "ruangkita-notifications";

export function getNotifications() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function addNotification(message) {
  const items = getNotifications();
  items.unshift({ id: Date.now(), message, createdAt: new Date().toLocaleString("id-ID") });
  localStorage.setItem(KEY, JSON.stringify(items));
  return items;
}
