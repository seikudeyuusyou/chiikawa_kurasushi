const useButton = document.getElementById("useButton");
const modalBackdrop = document.getElementById("modalBackdrop");
const bottomSheet = document.getElementById("bottomSheet");
const sheetClose = document.getElementById("sheetClose");
const confirmButton = document.getElementById("confirmButton");
const toast = document.getElementById("toast");

let used = false;

function openSheet() {
  if (used) return;

  modalBackdrop.classList.add("open");
  bottomSheet.classList.add("open");

  modalBackdrop.setAttribute("aria-hidden", "false");
  bottomSheet.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  modalBackdrop.classList.remove("open");
  bottomSheet.classList.remove("open");

  modalBackdrop.setAttribute("aria-hidden", "true");
  bottomSheet.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast() {
  toast.classList.add("show");
  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1050);
}

function markAsUsed() {
  if (used) return;
  used = true;

  // 動画では、使用確定後にボトムシートが閉じ、
  // 中央に「使用しました」のトーストが短時間表示されます。
  closeSheet();

  useButton.classList.add("used");
  useButton.innerHTML = "使用済み";
  useButton.disabled = true;

  showToast();
}

useButton.addEventListener("click", openSheet);
sheetClose.addEventListener("click", closeSheet);
modalBackdrop.addEventListener("click", closeSheet);
confirmButton.addEventListener("click", markAsUsed);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSheet();
  }
});
