function handleLogin() {
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();
  const errorEl = document.getElementById("login-error");

  const emailRegex = /^[^\s@]+@(yahoo|gmail|outlook|hotmail)\.[a-zA-Z]{2,}$/i;

  if (!email || !password) {
    errorEl.textContent = "Please fill in all fields.";
    errorEl.style.display = "block";
    return;
  }

  if (!emailRegex.test(email)) {
    errorEl.textContent = "Please enter a valid yahoo, gmail, outlook, or hotmail address.";
    errorEl.style.display = "block";
    return;
  }

  const result = login(email, password);

  if (result.success) {
    window.location.href = "index.html";
  } else {
    errorEl.textContent = result.message;
    errorEl.style.display = "block";
  }
}

window.onload = function() {
  if (getCurrentUser()) {
    window.location.href = "index.html";
    return;
  }
  document.getElementById("login-btn").addEventListener("click", handleLogin);

  const showPasswordCheckbox = document.getElementById("show-password");
  if (showPasswordCheckbox) {
    showPasswordCheckbox.addEventListener("change", function() {
      const passwordInput = document.getElementById("login-password");
      if (this.checked) {
        passwordInput.type = "text";
      } else {
        passwordInput.type = "password";
      }
    });
  }
};
