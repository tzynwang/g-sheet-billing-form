const f = document.getElementById("f");
const submit = document.getElementById("submit");
const msgContainer = document.getElementById("msg");
const msg = document.getElementById("msgText");
const close = document.getElementById("close");

function getTodayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
f.date.defaultValue = getTodayStr();

let msgTimer;
function showMsg(text, type) {
  clearTimeout(msgTimer);
  msg.textContent = text;
  msgContainer.className = type;
  msgTimer = setTimeout(() => {
    msg.textContent = "";
    msgContainer.className = "hide";
  }, 3000);
}
function hideMsg() {
  msg.textContent = "";
  msgContainer.className = "hide";
  clearTimeout(msgTimer);
}

function resetSubmit() {
  submit.textContent = "送出";
  submit.disabled = false;
}

function toSlashDate(value) {
  const [y, m, d] = value.split("-").map(Number); // Number() drops leading zeros
  return `${y}/${m}/${d}`;
}

f.addEventListener("submit", (e) => {
  e.preventDefault();
  submit.disabled = true;
  submit.textContent = "處理中";
  hideMsg();

  try {
    google.script.run
      .withSuccessHandler((r) => {
        const tags = [
          r.oneTime && "單次開銷",
          r.unexpected && "可以省的錢",
        ].filter(Boolean);
        showMsg(
          `已記錄：${r.date} | ${r.category} | ${r.description} | ${r.amount}` +
            (tags.length ? ` | ${tags.join(" | ")}` : ""),
          "ok",
        );
        f.reset();
        f.date.defaultValue = getTodayStr();
        resetSubmit();
      })
      .withFailureHandler((err) => {
        showMsg(err.message, "err");
        resetSubmit();
      })
      .addSpending({
        date: toSlashDate(f.date.value),
        category: f.category.value,
        description: f.description.value,
        amount: f.amount.value,
        oneTime: f.oneTime.checked,
        unexpected: f.unexpected.checked,
      });
  } catch (err) {
    showMsg(
      typeof google === "undefined"
        ? "無法連線 Google Apps Script"
        : err.message,
      "err",
    );
    resetSubmit();
  }
});

close.addEventListener("click", hideMsg);
