const detailsCard = document.getElementById("detailsCard");
const collectBtn = document.getElementById("collectItemBtn");

function renderNotFound() {
  detailsCard.innerHTML = `
    <div class="details-content">
      <h2>Item not found</h2>
      <p class="meta">This item may have already been claimed or removed from the registry.</p>
    </div>
  `;
}

function renderDetails(item) {
  const mediaHTML = (item.hasImage && item.imageSrc)
    ? `<img src="${item.imageSrc}" alt="${item.title}">`
    : `<div class="thumb" style="aspect-ratio: 4 / 3;"><div class="noimg">No image provided</div></div>`;

  const buildingFull = BUILDING_NAMES[item.location] || item.location;

  detailsCard.innerHTML = `
    <div class="details-grid">
      <div class="details-media">
        ${mediaHTML}
      </div>

      <div class="details-content">
        <span class="status-pill">Ready for Pickup · MN 1130 Desk</span>
        <h2>${item.title}</h2>
        <p class="meta">${buildingFull} (${item.location})</p>

        <div class="details-list">
          <div class="details-row">
            <strong>Category</strong>
            <span>${item.category}</span>
          </div>

          <div class="details-row">
            <strong>Location Found</strong>
            <span>${item.location} · ${normalizeRoom(item.room)}</span>
          </div>

          <div class="details-row">
            <strong>Date Found</strong>
            <span>${formatDateReadable(item.foundDate)}</span>
          </div>

          <div class="details-row">
            <strong>Pickup Office</strong>
            <span>MN 1130 Lost &amp; Found</span>
          </div>

          <div class="details-row details-row--full">
            <strong>Description</strong>
            <span>${item.description}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  if (collectBtn) {
    collectBtn.href = `collect.html?id=${encodeURIComponent(item.id)}`;
  }
}

const id = new URLSearchParams(window.location.search).get("id");
const item = id ? getAllItems().find((x) => x.id === id) : null;
if (!item) renderNotFound();
else renderDetails(item);
