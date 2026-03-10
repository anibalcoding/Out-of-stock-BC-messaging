(function () {
  function addStyles() {
    if (document.getElementById("custom-oos-style")) return;

    const style = document.createElement("style");
    style.id = "custom-oos-style";
    style.innerHTML = `
      .custom-oos-label {
        color: #d64541;
        font-weight: 700;
        font-size: 18px;
        margin: 12px 0 10px 0;
      }
    `;
    document.head.appendChild(style);
  }

  function addOutOfStockLabel() {
    const notifyContainer = document.querySelector("#instocknotify-container");
    if (!notifyContainer) return false;

    const infoBlock = document.querySelector(".productView-info");
    if (!infoBlock) return false;

    let label = document.querySelector(".custom-oos-label");

    if (!label) {
      label = document.createElement("div");
      label.className = "custom-oos-label";
      label.textContent = "Out of Stock";
      infoBlock.insertAdjacentElement("afterend", label);
    }

    return true;
  }

  function init() {
    addStyles();

    let tries = 0;
    const interval = setInterval(function () {
      const done = addOutOfStockLabel();
      tries++;
      if (done || tries > 40) clearInterval(interval);
    }, 500);

    const observer = new MutationObserver(function () {
      addOutOfStockLabel();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
