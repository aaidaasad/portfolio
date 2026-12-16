(function () {
  const container = document.getElementById("newItemsContainer");
  if (!container) return;

  const items = getAllItems();
  const newestThree = items.slice(0, 3);
  container.innerHTML = "";

  if (newestThree.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No new items reported this week.";
    container.appendChild(empty);
    return;
  }

  newestThree.forEach((item) => container.appendChild(createItemCard(item)));

  const countMap = {};
  items.forEach((it) => {
    countMap[it.location] = (countMap[it.location] || 0) + 1;
  });

  document.querySelectorAll("[data-building-count]").forEach((el) => {
    const code = el.getAttribute("data-building-count");
    const count = countMap[code] || 0;
    el.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  });

  document.querySelectorAll("[data-building-link]").forEach((el) => {
    el.addEventListener("click", () => {
      const code = el.getAttribute("data-building-link");
      window.location.href = `items.html?location=${encodeURIComponent(code)}`;
    });
  });
})();
