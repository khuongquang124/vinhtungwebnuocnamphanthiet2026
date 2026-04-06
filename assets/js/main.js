(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 768px)").matches) {
        setOpen(false);
      }
    });
  });

  window.addEventListener(
    "resize",
    function () {
      if (!window.matchMedia("(max-width: 768px)").matches) {
        setOpen(false);
      }
    },
    { passive: true }
  );
})();

(function () {
  var input = document.getElementById("tim-san-pham");
  var grid = document.querySelector(".product-grid");
  var status = document.getElementById("tim-san-pham-trang-thai");
  if (!input || !grid || !status) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll(".product-card"));
  var total = cards.length;

  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function applyFilter() {
    var keyword = normalize(input.value);
    var visible = 0;

    cards.forEach(function (card) {
      var nameNode = card.querySelector(".product-card__name");
      var name = normalize(nameNode ? nameNode.textContent : "");
      var matched = !keyword || name.indexOf(keyword) !== -1;
      card.classList.toggle("is-hidden", !matched);
      if (matched) visible += 1;
    });

    if (!keyword) {
      status.textContent = "";
      return;
    }
    status.textContent = visible
      ? "Tìm thấy " + visible + "/" + total + " sản phẩm."
      : "Không tìm thấy sản phẩm phù hợp.";
  }

  input.addEventListener("input", applyFilter);
})();
