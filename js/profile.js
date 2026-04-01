function loadProfileData() {
  requireAuth();
  
  const user = getCurrentUser();
  if (user) {
    document.getElementById("prof-name").value = user.name;
    document.getElementById("prof-phone").value = user.phone;
    document.getElementById("prof-email").value = user.email;
    document.getElementById("prof-gender").value = user.gender || "male";
  }
}

function handleSaveProfile() {
  const name = document.getElementById("prof-name").value.trim();
  const phone = document.getElementById("prof-phone").value.trim();
  const oldPassword = document.getElementById("prof-old-password").value.trim();
  const password = document.getElementById("prof-password").value.trim();
  const gender = document.getElementById("prof-gender").value;

  const errorEl = document.getElementById("prof-error");
  const successEl = document.getElementById("prof-success");
  errorEl.style.display = "none";
  successEl.style.display = "none";

  const nameRegex = /^[a-zA-Z\s]{2,50}$/;
  const phoneRegex = /^07\d{8}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

  if (!name || !phone || !gender) {
    errorEl.textContent = "Please fill in all required fields.";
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

  const user = getCurrentUser();

  if (password) {
    if (!oldPassword) {
      errorEl.textContent = "Please enter your old password to set a new one.";
      errorEl.style.display = "block";
      return;
    }
    if (oldPassword !== user.password) {
      errorEl.textContent = "Incorrect old password! Cannot change password.";
      errorEl.style.display = "block";
      return;
    }
    if (!passwordRegex.test(password)) {
      errorEl.textContent = "New password must be min 8 chars, with at least one letter and one number.";
      errorEl.style.display = "block";
      return;
    }
  }

  // Update in local DB
  const users = getUsers();
  
  const userIndex = users.findIndex(u => u.email === user.email);
  if (userIndex !== -1) {
    users[userIndex].name = name;
    users[userIndex].phone = phone;
    users[userIndex].gender = gender;
    
    if (password) {
      users[userIndex].password = password;
    }

    saveUsers(users);
    
    // Update active session
    user.name = name;
    user.phone = phone;
    user.gender = gender;
    if (password) {
      user.password = password;
    }
    document.getElementById("prof-password").value = "";
    saveCurrentUser(user);
    
    successEl.textContent = "Profile successfully updated!";
    successEl.style.display = "block";

    // Re-trigger update to navbar username
    const userNameEl = document.getElementById("nav-username");
    if(userNameEl) { userNameEl.textContent = "Hi, " + name; }
  } else {
    errorEl.textContent = "Fatal error: Could not save data.";
    errorEl.style.display = "block";
  }
}

window.onload = function() {
  loadProfileData();

  document.getElementById("prof-save-btn").addEventListener("click", handleSaveProfile);

  const showPasswordCheckbox = document.getElementById("show-prof-password");
  if (showPasswordCheckbox) {
    showPasswordCheckbox.addEventListener("change", function() {
      const passwordInput = document.getElementById("prof-password");
      if (this.checked) {
        passwordInput.type = "text";
      } else {
        passwordInput.type = "password";
      }
    });
  }
};
