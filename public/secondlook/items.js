const gridEl = document.getElementById("itemsGrid");
const searchEl = document.getElementById("searchFilter");
const categoryEl = document.getElementById("categoryFilter");
const locationEl = document.getElementById("locationFilter");
const roomEl = document.getElementById("roomFilter");
const resetBtn = document.getElementById("resetBtn");
const noResultsEl = document.getElementById("noResults");
const countEl = document.getElementById("resultsCount");

function refreshRoomOptions(items) {
  const previousValue = roomEl.value;
  const roomValues = [...new Set(items.map((item) => normalizeRoom(item.room)).sort((a, b) => a.localeCompare(b)))];

  roomEl.innerHTML = `<option value="all">All rooms</option>`;
  roomValues.forEach((room) => {
    const option = document.createElement("option");
    option.value = room;
    option.textContent = room;
    roomEl.appendChild(option);
  });

  roomEl.value = roomValues.includes(previousValue) ? previousValue : "all";
}

function matchesFilters(item) {
  const q = (searchEl ? searchEl.value.trim().toLowerCase() : "");
  const categoryVal = categoryEl.value;
  const locationVal = locationEl.value;
  const roomVal = roomEl.value;

  const queryOK =
    !q ||
    item.title.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.location.toLowerCase().includes(q) ||
    normalizeRoom(item.room).toLowerCase().includes(q);
  const categoryOK = categoryVal === "all" || item.category === categoryVal;
  const locationOK = locationVal === "all" || item.location === locationVal;
  const roomOK = roomVal === "all" || normalizeRoom(item.room) === roomVal;

  return queryOK && categoryOK && locationOK && roomOK;
}

function renderItems() {
  const allItems = getAllItems();
  refreshRoomOptions(allItems);
  const filtered = allItems.filter(matchesFilters);

  gridEl.innerHTML = "";
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allItems.length} found campus items`;
  }

  if (filtered.length === 0) {
    noResultsEl.classList.remove("hidden");
  } else {
    noResultsEl.classList.add("hidden");
    filtered.forEach((item) => gridEl.appendChild(createItemCard(item)));
  }
}

const params = new URLSearchParams(window.location.search);
const presetLocation = params.get("location");
if (presetLocation && [...locationEl.options].some((opt) => opt.value === presetLocation)) {
  locationEl.value = presetLocation;
}

if (searchEl) searchEl.addEventListener("input", renderItems);
categoryEl.addEventListener("change", renderItems);
locationEl.addEventListener("change", renderItems);
roomEl.addEventListener("change", renderItems);
resetBtn.addEventListener("click", () => {
  if (searchEl) searchEl.value = "";
  categoryEl.value = "all";
  locationEl.value = "all";
  roomEl.value = "all";
  if (window.location.search) {
    window.history.replaceState({}, "", window.location.pathname);
  }
  renderItems();
});

renderItems();
