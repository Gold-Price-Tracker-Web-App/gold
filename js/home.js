let newsArticles = [];
let myChart = null;

async function startHomePage() {
  await fetchGoldPrice();
  updatePriceDisplay();
  updateRatesDisplay();
  loadChart();
  loadNews();

  setInterval(async function () {
    await fetchGoldPrice();
    updatePriceDisplay();
    updateRatesDisplay();
    updateChart();
  }, UPDATE_INTERVAL);
}

function updatePriceDisplay() {
  document.getElementById("ounce-price").textContent = formatPrice(currentOuncePrice);
  document.getElementById("ounce-price-sub").textContent =
    (currentOuncePrice * JOD_RATE).toFixed(2) + " JOD / oz";
  document.getElementById("last-updated").textContent =
    "Updated: " + new Date().toLocaleTimeString();
}

function updateRatesDisplay() {
  document.getElementById("price-24k").textContent = formatPrice(getKaratPrice("24"));
  document.getElementById("price-21k").textContent = formatPrice(getKaratPrice("21"));
  document.getElementById("price-18k").textContent = formatPrice(getKaratPrice("18"));
  document.getElementById("price-rashadi").textContent = formatPrice(getCoinPrice("rashadi"));
  document.getElementById("price-english").textContent = formatPrice(getCoinPrice("english"));
  document.getElementById("price-bar").textContent = formatPrice(getBarPrice());
}

function toggleCurrency(btn) {
  if (currentCurrency === "USD") {
    currentCurrency = "JOD";
    btn.textContent = "JOD";
  } else {
    currentCurrency = "USD";
    btn.textContent = "USD";
  }
  updatePriceDisplay();
  updateRatesDisplay();
}

function loadChart() {
  let history = getPriceHistory();
  let labels = history.map(function (h) {
    return h.date;
  });
  let prices = history.map(function (h) {
    return h.price;
  });

  let ctx = document.getElementById("priceChart").getContext("2d");
  myChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Gold Price (USD/oz)",
          data: prices,
          borderColor: "#c98a6a",
          backgroundColor: "rgba(201,138,106,0.1)",
          borderWidth: 2,
          pointRadius: 3,
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#e8e4e0" } },
      },
      scales: {
        x: { ticks: { color: "#ffffff" }, grid: { color: "#2a2435" } },
        y: { ticks: { color: "#ffffff" }, grid: { color: "#2a2435" } },
      },
    },
  });
}

function updateChart() {
  let history = getPriceHistory();
  myChart.data.labels = history.map(function (h) {
    return h.date;
  });
  myChart.data.datasets[0].data = history.map(function (h) {
    return h.price;
  });
  myChart.update();
}

async function loadNews() {
  newsArticles = await fetchNews();
  renderNewsCards();
}

function renderNewsCards() {
  let container = document.getElementById("news-cards-container");
  if (!container) return;
  if (newsArticles.length === 0) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = newsArticles.map(function(article) {
    let date = new Date(article.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    return '<div class="col-md-4">' +
      '<div class="news-card">' +
        '<img class="news-card-img" src="' + article.image_url + '" alt="" onerror="this.style.display=\'none\'">' +
        '<div class="news-card-body">' +
          '<div class="news-card-meta">' +
          '</div>' +
          '<div class="news-card-title">' + article.title + '</div>' +
          '<div class="news-card-desc">' + article.description + '</div>' +
          '<a href="' + article.url + '" target="_blank" rel="noopener" class="news-card-link">Read Article </a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join("");
}

function updateNavbar() {
  let user = getCurrentUser();
  let login = document.getElementById("nav-login");
  let logoutBtn = document.getElementById("nav-logout");
  let uname = document.getElementById("nav-username");

  if (user) {
    if (login) login.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
    if (uname) {
      uname.style.display = "inline-flex";
      uname.style.alignItems = "center";
      uname.style.gap = "8px";
      uname.style.background = "rgba(201, 138, 106, 0.1)";
      uname.style.padding = "6px 14px";
      uname.style.borderRadius = "20px";
      uname.style.border = "1px solid rgba(201, 138, 106, 0.2)";
      uname.style.transition = "all 0.3s ease";

      uname.innerHTML = `<span class="fw-medium text-white" style="letter-spacing: 0.5px; font-size: 13px;">${user.name}</span>`;

      uname.onmouseover = function() {
        this.style.background = "rgba(201, 138, 106, 0.2)";
        this.style.borderColor = "var(--gold)";
      };
      uname.onmouseout = function() {
        this.style.background = "rgba(201, 138, 106, 0.1)";
        this.style.borderColor = "rgba(201, 138, 106, 0.2)";
      };
    }
  }
}

window.onload = function () {
  updateNavbar();
  startHomePage();

  let btn = document.getElementById("currency-toggle");
  btn.addEventListener("click", function () {
    toggleCurrency(btn);
  });

  document.getElementById("nav-logout").addEventListener("click", logout);
};
