const f = document.getElementById("f");
const submit = document.getElementById("submit");
const msg = document.getElementById("msg");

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
  msg.className = type;
  msgTimer = setTimeout(() => {
    msg.textContent = "";
    msg.className = "";
  }, 3000);
}

function toSlashDate(value) {
  const [y, m, d] = value.split("-").map(Number); // Number() drops leading zeros
  return `${y}/${m}/${d}`;
}

f.addEventListener("submit", (e) => {
  e.preventDefault();
  submit.disabled = true;
  submit.textContent = "處理中";
  msg.className = "";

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
      submit.disabled = false;
    })
    .withFailureHandler((err) => {
      showMsg(err.message, "err");
      submit.disabled = false;
    })
    .addSpending({
      date: toSlashDate(f.date.value),
      category: f.category.value,
      description: f.description.value,
      amount: f.amount.value,
      oneTime: f.oneTime.checked,
      unexpected: f.unexpected.checked,
    });
});
