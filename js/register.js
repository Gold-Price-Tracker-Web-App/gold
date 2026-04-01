function handleRegister() {
  const name = document.getElementById("reg-name").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value.trim();
  const gender = document.getElementById("reg-gender").value;

  const errorEl = document.getElementById("reg-error");
  const successEl = document.getElementById("reg-success");
  errorEl.style.display = "none";
  successEl.style.display = "none";

  const nameRegex = /^[a-zA-Z\s]{2,50}$/;
  const phoneRegex = /^07\d{8}$/;
  const emailRegex = /^[^\s@]+@(yahoo|gmail|outlook|hotmail)\.[a-zA-Z]{2,}$/i;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

  if (!name || !phone || !email || !password || !gender) {
    errorEl.textContent = "Please fill in all fields.";
    errorEl.style.display = "block";
    return;
  }

  if (!nameRegex.test(name)) {
    errorEl.textContent = "Name must contain only letters and space (2-50 chars).";
    errorEl.style.display = "block";
    return;
  }

  if (!phoneRegex.test(phone)) {
    errorEl.textContent = "Phone number must be exactly 10 digits and start with 07.";
    errorEl.style.display = "block";
    return;
  }

  if (!emailRegex.test(email)) {
    errorEl.textContent = "Email must be a yahoo, gmail, outlook, or hotmail address.";
    errorEl.style.display = "block";
    return;
  }

  if (!passwordRegex.test(password)) {
    errorEl.textContent = "Password must be min 8 chars, with at least one letter and one number.";
    errorEl.style.display = "block";
    return;
  }

  const result = register(name, phone, email, password, gender);

  if (result.success) {
    login(email, password);
    successEl.textContent = "Account created! Redirecting to dashboard...";
    successEl.style.display = "block";
    setTimeout(function() {
      window.location.href = "index.html";
    }, 1000);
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
  document.getElementById("register-btn").addEventListener("click", handleRegister);

  const showPasswordCheckbox = document.getElementById("show-reg-password");
  if (showPasswordCheckbox) {
    showPasswordCheckbox.addEventListener("change", function() {
      const passwordInput = document.getElementById("reg-password");
      if (this.checked) {
        passwordInput.type = "text";
      } else {
        passwordInput.type = "password";
      }
    });
  }
};
