const f = document.getElementById("f");
const submitBtn = document.getElementById("submit");
const notification = document.getElementById("notification");
const notificationText = document.getElementById("notification-text");
const notificationCloseBtn = document.getElementById("notification-close");

function getTodayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function resetForm() {
  f.reset();
  f.date.defaultValue = getTodayStr();
}
resetForm();

let notificationTimer;
function showNotification(text, type) {
  clearTimeout(notificationTimer);
  notificationText.textContent = text;
  notification.className = type;
  notification.hidden = false;
  if (type === "success") {
    notificationTimer = setTimeout(hideNotification, 3000);
  }
}
function hideNotification() {
  notificationText.textContent = "";
  notification.hidden = true;
  clearTimeout(notificationTimer);
}

function resetSubmitBtn() {
  submitBtn.textContent = "送出";
  submitBtn.disabled = false;
}

function showError(text) {
  showNotification(text, "error");
  resetSubmitBtn();
}

function toSlashDate(value) {
  const [y, m, d] = value.split("-").map(Number); // Number() drops leading zeros
  return `${y}/${m}/${d}`;
}

function formatRecord(r) {
  const tags = [r.oneTime && "單次開銷", r.unexpected && "可以省的錢"].filter(
    Boolean,
  );
  return [r.date, r.category, r.description, r.amount, ...tags].join(" | ");
}

f.addEventListener("submit", (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "處理中";
  hideNotification();

  if (typeof google === "undefined") {
    showError("無法連線 Google Apps Script");
    return;
  }

  google.script.run
    .withSuccessHandler((r) => {
      showNotification(`已記錄：${formatRecord(r)}`, "success");
      resetForm();
      resetSubmitBtn();
    })
    .withFailureHandler((err) => showError(err.message))
    .addSpending({
      date: toSlashDate(f.date.value),
      category: f.category.value,
      description: f.description.value,
      amount: f.amount.value,
      oneTime: f.oneTime.checked,
      unexpected: f.unexpected.checked,
    });
});

notificationCloseBtn.addEventListener("click", hideNotification);
