const BUILDING_NAMES = {
  CCT: "Communication, Culture & Technology",
  DV: "William G. Davis Building",
  IB: "Instructional Centre",
  DH: "Deerfield Hall",
  MN: "Maanjiwe nendamowinan",
  KN: "Kaneff Centre",
  Other: "Other Campus Area"
};

function getUploadedItems() {
  const saved = localStorage.getItem("uploadedItems");
  return saved ? JSON.parse(saved) : [];
}

function saveUploadedItems(items) {
  localStorage.setItem("uploadedItems", JSON.stringify(items));
}

function getAllItems() {
  return [...getUploadedItems(), ...ITEMS];
}

function normalizeRoom(room) {
  return (room || "").trim() || "Other";
}

function formatDateReadable(iso) {
  if (!iso) return "Not listed";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function createItemCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const btn = document.createElement("button");
  btn.className = "card-btn";
  btn.type = "button";
  btn.addEventListener("click", () => {
    window.location.href = `item.html?id=${encodeURIComponent(item.id)}`;
  });

  const thumb = document.createElement("div");
  thumb.className = "thumb";

  if (item.hasImage && item.imageSrc) {
    const img = document.createElement("img");
    img.src = item.imageSrc;
    img.alt = item.title;
    thumb.appendChild(img);
  } else {
    const noimg = document.createElement("div");
    noimg.className = "noimg";
    noimg.textContent = "No image provided";
    thumb.appendChild(noimg);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.className = "item-title";
  title.textContent = item.title;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = `${item.location} · ${normalizeRoom(item.room)} · ${formatDateReadable(item.foundDate)}`;

  const badges = document.createElement("div");
  badges.className = "badges";

  const catBadge = document.createElement("span");
  catBadge.className = "badge badge--accent";
  catBadge.textContent = item.category;

  const locBadge = document.createElement("span");
  locBadge.className = "badge";
  locBadge.textContent = item.location;

  const roomBadge = document.createElement("span");
  roomBadge.className = "badge";
  roomBadge.textContent = normalizeRoom(item.room);

  badges.appendChild(catBadge);
  badges.appendChild(locBadge);
  badges.appendChild(roomBadge);

  body.appendChild(title);
  body.appendChild(meta);
  body.appendChild(badges);

  btn.appendChild(thumb);
  btn.appendChild(body);
  card.appendChild(btn);

  return card;
}
