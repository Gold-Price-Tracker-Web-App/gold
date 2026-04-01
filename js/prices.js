async function startPricesPage() {
  await fetchGoldPrice();
  updateAllPrices();

  setInterval(async function() {
    await fetchGoldPrice();
    updateAllPrices();
  }, UPDATE_INTERVAL);
}

function updateAllPrices() {
  document.getElementById("price-24k").textContent = formatPrice(getKaratPrice("24"));
  document.getElementById("price-21k").textContent = formatPrice(getKaratPrice("21"));
  document.getElementById("price-18k").textContent = formatPrice(getKaratPrice("18"));
  document.getElementById("price-rashadi").textContent = formatPrice(getCoinPrice("rashadi"));
  document.getElementById("price-english").textContent = formatPrice(getCoinPrice("english"));
  document.getElementById("price-bar").textContent = formatPrice(getBarPrice());
  document.getElementById("price-ounce").textContent = formatPrice(currentOuncePrice);

  const timeEls = document.querySelectorAll(".last-updated");
  timeEls.forEach(function(el) {
    el.textContent = "Updated: " + new Date().toLocaleTimeString();
  });
}

function toggleCurrency(btn) {
  if (currentCurrency === "USD") {
    currentCurrency = "JOD";
    btn.textContent = "JOD";
  } else {
    currentCurrency = "USD";
    btn.textContent = "USD";
  }
  updateAllPrices();
}

function updateNavbar() {
  const user = getCurrentUser();
  const loginLink = document.getElementById("nav-login");
  const logoutBtn = document.getElementById("nav-logout");
  const userName = document.getElementById("nav-username");

  if (user) {
    if (loginLink) loginLink.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
    if (userName) {
      userName.style.display = "inline-flex";
      userName.style.alignItems = "center";
      userName.style.gap = "8px";
      userName.style.background = "rgba(201, 138, 106, 0.1)";
      userName.style.padding = "6px 14px";
      userName.style.borderRadius = "20px";
      userName.style.border = "1px solid rgba(201, 138, 106, 0.2)";
      userName.style.transition = "all 0.3s ease";
      
      const icon = `<span style="font-size: 14px; background: rgba(201, 138, 106, 0.2); border-radius: 50%; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center;">👤</span>`;
      userName.innerHTML = `${icon} <span class="fw-medium text-white" style="letter-spacing: 0.5px; font-size: 13px;">${user.name}</span>`;
      
      userName.onmouseover = function() {
        this.style.background = "rgba(201, 138, 106, 0.2)";
        this.style.borderColor = "var(--gold)";
      };
      userName.onmouseout = function() {
        this.style.background = "rgba(201, 138, 106, 0.1)";
        this.style.borderColor = "rgba(201, 138, 106, 0.2)";
      };
    }
  }
}

window.onload = function() {
  updateNavbar();
  startPricesPage();

  var currencyBtn = document.getElementById("currency-toggle");
  currencyBtn.addEventListener("click", function() { toggleCurrency(currencyBtn); });

  document.getElementById("nav-logout").addEventListener("click", logout);
};
