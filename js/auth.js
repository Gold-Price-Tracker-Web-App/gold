function register(name, phone, email, password, gender) {
  const users = getUsers();

  const exists = users.find(function(u) { return u.email === email; });
  if (exists) {
    return { success: false, message: "Email already registered." };
  }

  const newUser = { name, phone, email, password, gender };
  users.push(newUser);
  saveUsers(users);

  return { success: true };
}

function login(email, password) {
  const users = getUsers();

  const user = users.find(function(u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    return { success: false, message: "Wrong email or password." };
  }

  saveCurrentUser(user);
  return { success: true };
}

function logout() {
  clearCurrentUser();
  window.location.href = "login.html";
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
  }
}
