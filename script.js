const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const registerMessage = document.getElementById("register-message");
const loginMessage = document.getElementById("login-message");
const welcomeMessage = document.getElementById("welcome-message");
const logoutLink = document.getElementById("logout-link");

function getValue(id) {
  var element = document.getElementById(id);

  if (element) {
    return element.value;
  } else {
    return "";
  }
}

function showMessage(el, text, type) {
  if (el) {
    el.textContent = text;
    el.className = `message ${type}`;
  }
}

function getUsers() {
  const data = localStorage.getItem("inspireUsers");

  if (data) {
    return JSON.parse(data);
  } else {
    return [];
  }
}

function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("inspireUsers", JSON.stringify(users));
}

function getUser(email) {
  var users = getUsers();

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return users[i];
    }
  }

  return null;
}

function setLoggedIn(email) {
  localStorage.setItem("inspireLoggedIn", email);
}

function getLoggedIn() {
  return localStorage.getItem("inspireLoggedIn");
}

function clearLogin() {
  localStorage.removeItem("inspireLoggedIn");
}

function handleRegister(e) {
  e.preventDefault();

  const fullName = getValue("fullName").trim();
  const email = getValue("email").trim().toLowerCase();
  const mobile = getValue("mobile").trim();
  const password = getValue("password");

  if (!fullName || !email || !mobile || !password) {
    showMessage(registerMessage, "All fields are required.", "error");
    return;
  }

  if (mobile.length < 10) {
    showMessage(registerMessage, "Enter a valid mobile number.", "error");
    return;
  }

  if (password.length < 6) {
    showMessage(registerMessage, "Password must be at least 6 characters.", "error");
    return;
  }

  if (getUser(email)) {
    showMessage(registerMessage, "Email is already registered. Please login.", "error");
    return;
  }

  saveUser({ fullName, email, mobile, password });
  showMessage(registerMessage, "Registration successful. Redirecting to login...", "success");
}

function handleLogin(e) {
  e.preventDefault();

  const email = getValue("loginEmail").trim().toLowerCase();
  const password = getValue("loginPassword");
  const user = getUser(email);

  if (!email || !password) {
    showMessage(loginMessage, "Enter both email and password.", "error");
    return;
  }

  if (!user || user.password !== password) {
    showMessage(loginMessage, "Email or password is incorrect.", "error");
    return;
  }

  setLoggedIn(email);
  window.location.href = "home.html";
}

function initHomePage() {
  const user = getUser(getLoggedIn());

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  if (welcomeMessage) {
    welcomeMessage.textContent = `Hello, ${user.fullName}! You have successfully logged in.`;
  }
}

if (registerForm) {
  registerForm.addEventListener("submit", handleRegister);
}

if (loginForm) {
  loginForm.addEventListener("submit", handleLogin);
}

if (welcomeMessage) {
  initHomePage();
}

if (logoutLink) {
  logoutLink.addEventListener("click", function (e) {
    e.preventDefault();
    clearLogin();
    window.location.href = "login.html";
  });
}
