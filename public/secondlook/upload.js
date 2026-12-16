const uploadForm = document.getElementById("uploadForm");
const roomInput = document.getElementById("room");
const photoInput = document.getElementById("photo");
const previewWrap = document.getElementById("uploadPreview");
const previewImg = document.getElementById("uploadPreviewImg");

function generateItemId(category) {
  const prefixMap = {
    Technology: "tech",
    Clothing: "cloth",
    "School Supplies": "school",
    Other: "other"
  };
  return `${prefixMap[category] || "item"}-${Date.now()}`;
}

if (photoInput && previewWrap && previewImg) {
  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (!file) {
      previewWrap.classList.add("hidden");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      previewImg.src = reader.result;
      previewWrap.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });
}

uploadForm.addEventListener("reset", () => {
  if (previewWrap) previewWrap.classList.add("hidden");
});

uploadForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const itemName = document.getElementById("itemName").value.trim();
  const category = document.getElementById("category").value;
  const location = document.getElementById("location").value;
  const room = roomInput.value.trim();
  const foundDate = document.getElementById("foundDate").value;
  const description = document.getElementById("description").value.trim();
  const file = photoInput.files[0];

  if (!room) {
    alert("Please enter a room number or spot where the item was found.");
    return;
  }

  function saveItem(imageSrc = "", hasImage = false) {
    const newItem = {
      id: generateItemId(category),
      title: itemName,
      category,
      location,
      room,
      foundDate,
      description,
      hasImage,
      imageSrc
    };

    const uploadedItems = getUploadedItems();
    uploadedItems.unshift(newItem);
    saveUploadedItems(uploadedItems);

    alert("Item uploaded to the UTM Second Look catalog!");
    uploadForm.reset();
    window.location.href = "items.html";
  }

  if (file) {
    const reader = new FileReader();
    reader.onload = () => saveItem(reader.result, true);
    reader.readAsDataURL(file);
  } else {
    saveItem("", false);
  }
});
