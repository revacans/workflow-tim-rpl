import { login, currentUser, logout } from "./auth.js";
import { createBooking, getBookings } from "./booking.js";
import { getNotifications } from "./notification.js";

const $ = selector => document.querySelector(selector);
const loginView = $("#login-view");
const appView = $("#app-view");

function showApp() {
  const user = currentUser();
  loginView.hidden = Boolean(user);
  appView.hidden = !user;
  if (user) {
    $("#user-name").textContent = user;
    $("#borrower").value = user;
    renderBookings();
    renderNotifications();
  }
}

function renderBookings() {
  const items = getBookings();
  $("#booking-list").innerHTML = items.length ? items.map(item => `
    <article class="booking-item">
      <h3>${escapeHtml(item.room)} <span class="status">${escapeHtml(item.status)}</span></h3>
      <p><b>${escapeHtml(item.borrower)}</b> · ${escapeHtml(item.date)} · ${escapeHtml(item.startTime)}–${escapeHtml(item.endTime)}</p>
      <p>${escapeHtml(item.purpose)}</p>
    </article>`).join("") : '<p class="muted">Belum ada pengajuan peminjaman.</p>';
}

function renderNotifications() {
  const items = getNotifications();
  $("#notification-count").textContent = items.length;
  $("#notification-list").innerHTML = items.length ? items.map(item => `
    <article class="notification-item"><p>${escapeHtml(item.message)}</p><p>${escapeHtml(item.createdAt)}</p></article>`).join("") : '<p class="muted">Belum ada notifikasi.</p>';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}

$("#login-form").addEventListener("submit", event => {
  event.preventDefault();
  const result = login($("#username").value, $("#password").value);
  const message = $("#login-message");
  message.textContent = result.ok ? "Login berhasil." : result.message;
  message.className = `message ${result.ok ? "success" : "error"}`;
  if (result.ok) showApp();
});

$("#logout-button").addEventListener("click", () => { logout(); showApp(); });

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab === button));
    document.querySelectorAll(".tab-panel").forEach(panel => panel.hidden = panel.id !== `${button.dataset.tab}-panel`);
    if (button.dataset.tab === "schedule") renderBookings();
    if (button.dataset.tab === "notifications") renderNotifications();
  });
});

$("#booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = {
    borrower: $("#borrower").value.trim(),
    room: $("#room").value,
    date: $("#booking-date").value,
    startTime: $("#start-time").value,
    endTime: $("#end-time").value,
    purpose: $("#purpose").value.trim()
  };
  const result = createBooking(data);
  const message = $("#booking-message");
  message.textContent = result.message;
  message.className = `message ${result.valid ? "success" : "error"}`;
  if (result.valid) {
    event.target.reset();
    $("#borrower").value = currentUser();
    renderBookings();
    renderNotifications();
  }
});

showApp();
