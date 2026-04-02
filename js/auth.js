function register(name, phone, email, password, gender) {
  let users = getUsers();
  let exists = users.find(function(u) { return u.email === email; });

  if (exists) {
    return { success: false, message: "Email already registered." };
  } else {
    let newUser = { name, phone, email, password, gender };
    users.push(newUser);
    saveUsers(users);
    return { success: true };
  }
}

function login(email, password) {
  let users = getUsers();
  let user = users.find(function(u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    return { success: false, message: "Wrong email or password." };
  } else {
    saveCurrentUser(user);
    return { success: true };
  }
}

function logout() {
  clearCurrentUser();
  window.location.href = "login.html";
}

function requireAuth() {
  let user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
  }
}
