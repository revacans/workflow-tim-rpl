const DEMO_USER = "mahasiswa";
const DEMO_PASSWORD = "rpl123";

export function login(username, password) {
  if (username.trim().toLowerCase() === DEMO_USER && password === DEMO_PASSWORD) {
    localStorage.setItem("ruangkita-user", "Mahasiswa");
    return { ok: true, name: "Mahasiswa" };
  }
  return { ok: false, message: "Nama pengguna atau kata sandi demo salah." };
}

export function currentUser() {
  return localStorage.getItem("ruangkita-user");
}

export function logout() {
  localStorage.removeItem("ruangkita-user");
}
